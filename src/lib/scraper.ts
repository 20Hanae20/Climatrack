import puppeteer from "puppeteer";
import * as cheerio from "cheerio";
import { connectDB } from "./db";
import Schedule from "@/models/Schedule";
import Trainer from "@/models/Trainer";
import TrainerAbsence from "@/models/TrainerAbsence";

type ScheduleItem = {
  group: string;
  day: string;
  start: string;
  end: string;
  module: string;
  trainer?: string;
  room?: string;
};

type AbsenceItem = {
  trainerName: string;
  date: string; // ISO
  reason?: string;
};

export async function scrapeAndUpsert(opts?: {
  url?: string;
  adminId?: string;
}) {
  const url =
    opts?.url ??
    process.env.SCRAPER_URL ??
    "https://example-ista-site.local/schedule";
  const adminId = opts?.adminId ?? process.env.ADMIN_ID ?? null;

  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();

  const result: { schedules: number; absences: number; logs: string[] } = {
    schedules: 0,
    absences: 0,
    logs: [],
  };

  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    const html = await page.content();
    const $ = cheerio.load(html);

    // Attempt to parse schedule tables
    const schedules: ScheduleItem[] = [];

    $("table").each((i, table) => {
      // naive parsing: assume header row contains day/time/group info
      const headers = $(table)
        .find("thead th")
        .map((i, el) => $(el).text().trim())
        .get();
      $(table)
        .find("tbody tr")
        .each((ri, row) => {
          const cols = $(row)
            .find("td")
            .map((ci, c) => $(c).text().trim())
            .get();
          if (cols.length >= 4) {
            const item: ScheduleItem = {
              group: cols[0] || "unknown",
              day: cols[1] || "unknown",
              start: cols[2] || "00:00",
              end: cols[3] || "00:00",
              module: cols[4] || headers[4] || "Module",
              trainer: cols[5] || undefined,
              room: cols[6] || undefined,
            };
            schedules.push(item);
          }
        });
    });

    // Fallback: look for elements with class "schedule-item"
    if (schedules.length === 0) {
      $(".schedule-item").each((i, el) => {
        const group = $(el).find(".group").text().trim() || "unknown";
        const day = $(el).find(".day").text().trim() || "unknown";
        const start = $(el).find(".start").text().trim() || "00:00";
        const end = $(el).find(".end").text().trim() || "00:00";
        const moduleName = $(el).find(".module").text().trim() || "Module";
        const trainer = $(el).find(".trainer").text().trim() || undefined;
        const room = $(el).find(".room").text().trim() || undefined;
        schedules.push({
          group,
          day,
          start,
          end,
          module: moduleName,
          trainer,
          room,
        });
      });
    }

    // Parse absences: look for lists or tables with "absence" in id/class
    const absences: AbsenceItem[] = [];
    $("[class*=absence], [id*=absence]").each((i, el) => {
      const trainerName =
        $(el).find(".trainer, .name").text().trim() || $(el).text().trim();
      const dateText =
        $(el).find(".date").text().trim() || new Date().toISOString();
      absences.push({
        trainerName,
        date: new Date(dateText).toISOString(),
        reason: undefined,
      });
    });

    // Upsert schedule data per group
    const groups = Array.from(new Set(schedules.map((s) => s.group)));
    for (const g of groups) {
      const items = schedules.filter((s) => s.group === g);
      const fileName = `scraped-${g}-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;
      const extractedData = JSON.stringify(items, null, 2);

      await connectDB();
      const existing = await Schedule.findOne({ fileName }).lean();
      if (existing) {
        await Schedule.findByIdAndUpdate(existing._id, {
          extractedData,
          updatedAt: new Date(),
        });
        result.logs.push(`Updated schedule for ${g}`);
      } else {
        await Schedule.create({
          uploadedBy: adminId ?? "system",
          fileName,
          fileType: "scraped",
          fileUrl: url,
          extractedData,
        });
        result.logs.push(`Created schedule for ${g}`);
      }
      result.schedules += 1;
    }

    // Insert trainer absences
    for (const a of absences) {
      // try to match a trainer by last name
      const nameParts = a.trainerName.split(/\s+/).filter(Boolean);
      let matchedTrainer = null;
      if (nameParts.length) {
        const last = nameParts[nameParts.length - 1];
        matchedTrainer = await Trainer.findOne({})
          .populate({ path: "userId" })
          .catch(() => null);
      }

      const trainerId = matchedTrainer ? (matchedTrainer as any)._id : null;
      await TrainerAbsence.create({
        trainerId: trainerId ?? "",
        date: new Date(a.date),
        reason: "OTHER",
        notes: `Reported by scraper: ${a.trainerName}`,
      });
      result.absences += 1;
      result.logs.push(`Inserted absence for ${a.trainerName}`);
    }
  } catch (err) {
    result.logs.push(`Error during scrape: ${String(err)}`);
    throw err;
  } finally {
    await browser.close();
  }

  return result;
}

export default scrapeAndUpsert;
