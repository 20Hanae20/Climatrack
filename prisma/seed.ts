import { PrismaClient } from "@prisma/client";
import { hashPassword } from "@/lib/password";

const db = new PrismaClient();

async function seedDatabase() {
  console.log("🌱 Seeding database (OFPPT/ISTA fixtures)...");

  try {
    // Clear existing data (order matters because of relations)
    await db.chatMessage.deleteMany({});
    await db.notification.deleteMany({});
    await db.trainerAbsence.deleteMany({});
    await db.faceRecognition.deleteMany({});
    await db.attendance.deleteMany({});
    await db.courseEnrollment.deleteMany({});
    await db.course.deleteMany({});
    await db.schedule.deleteMany({});
    await db.student.deleteMany({});
    await db.trainer.deleteMany({});
    await db.user.deleteMany({});

    // Common password for test accounts
    const defaultPassword = "Password123!";
    const defaultHash = await hashPassword(defaultPassword);

    // 1) Admin
    const adminUser = await db.user.create({
      data: {
        firstName: "Site",
        lastName: "Admin",
        email: "admin@ofppt.ma",
        passwordHash: defaultHash,
        role: "ADMIN",
        isActive: true,
      },
    });

    // 2) Trainers (formateurs)
    const trainersData = [
      { firstName: "Hassan", lastName: "Kabbadj", email: "h.kabbadj@ofppt.ma" },
      { firstName: "Ali", lastName: "Ascour", email: "a.ascour@ofppt.ma" },
      { firstName: "Youssef", lastName: "Daoudi", email: "y.daoudi@ofppt.ma" },
    ];

    const trainerProfiles: Array<any> = [];

    for (const t of trainersData) {
      const u = await db.user.create({
        data: {
          firstName: t.firstName,
          lastName: t.lastName,
          email: t.email,
          passwordHash: defaultHash,
          role: "TRAINER",
          photoUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            `${t.firstName}+${t.lastName}`
          )}`,
          isActive: true,
        },
      });

      const profile = await db.trainer.create({
        data: {
          userId: u.id,
          department: "Informatique",
          specialization: "Général",
        },
      });

      trainerProfiles.push({ user: u, profile });
      console.log(`✅ Created trainer: ${u.email}`);
    }

    // 3) Students (stagiaires) - realistic names/emails at ISTA
    const studentsData = [
      { firstName: "Youssef", lastName: "El Idrissi", email: "youssef.elidrissi@ista.ac.ma", group: "2GI" },
      { firstName: "Leila", lastName: "Benomar", email: "leila.benomar@ista.ac.ma", group: "2GI" },
      { firstName: "Omar", lastName: "Bouzid", email: "omar.bouzid@ista.ac.ma", group: "2GI" },
      { firstName: "Sara", lastName: "Azizi", email: "sara.azizi@ista.ac.ma", group: "1ASM" },
      { firstName: "Mehdi", lastName: "Lahmar", email: "mehdi.lahmar@ista.ac.ma", group: "1ASM" },
    ];

    const seededStudents: Array<any> = [];

    for (const s of studentsData) {
      const u = await db.user.create({
        data: {
          firstName: s.firstName,
          lastName: s.lastName,
          email: s.email,
          passwordHash: defaultHash,
          role: "STUDENT",
          photoUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            `${s.firstName}+${s.lastName}`
          )}`,
          isActive: true,
        },
      });

      const student = await db.student.create({
        data: {
          userId: u.id,
          enrollmentId: `ENR-${Math.floor(1000 + Math.random() * 9000)}`,
          group: s.group,
        },
      });

      seededStudents.push({ user: u, student });
      console.log(`✅ Created student: ${u.email} (group ${s.group})`);
    }

    // 4) Link trainers to groups via placeholder courses (so trainers are associated with groups)
    const coursesData = [
      { name: "Introduction au Web", module: "Frontend", group: "2GI", dayOfWeek: "Monday", startTime: "09:00", endTime: "11:00", trainerProfileIndex: 0 },
      { name: "Systèmes Embarqués", module: "ASM", group: "1ASM", dayOfWeek: "Tuesday", startTime: "10:00", endTime: "12:00", trainerProfileIndex: 1 },
      { name: "Bases de données", module: "BD", group: "2GI", dayOfWeek: "Wednesday", startTime: "13:00", endTime: "15:00", trainerProfileIndex: 2 },
    ];

    const createdCourses: Array<any> = [];
    for (const c of coursesData) {
      const course = await db.course.create({
        data: {
          name: c.name,
          module: c.module,
          group: c.group,
          dayOfWeek: c.dayOfWeek,
          startTime: c.startTime,
          endTime: c.endTime,
          room: "Salle 101",
          trainerId: trainerProfiles[c.trainerProfileIndex].profile.id,
        },
      });
      createdCourses.push(course);
      console.log(`✅ Created course ${course.name} for group ${course.group}`);
    }

    // 5) Create empty schedules (to be populated by scraper later)
    const groups = Array.from(new Set(studentsData.map((s) => s.group)));
    for (const g of groups) {
      await db.schedule.create({
        data: {
          uploadedBy: adminUser.id,
          fileName: `empty-schedule-${g}.json`,
          fileType: "empty",
          fileUrl: "",
          extractedData: JSON.stringify([]),
        },
      });
      console.log(`🗂️ Created empty schedule placeholder for group ${g}`);
    }

    // 6) Enroll students into the placeholder courses for realistic relations
    for (const s of seededStudents) {
      // enroll into first course matching their group (if any)
      const courseForGroup = createdCourses.find((c) => c.group === s.student.group);
      if (courseForGroup) {
        await db.courseEnrollment.create({
          data: { studentId: s.student.id, courseId: courseForGroup.id },
        });
      }
    }

    console.log("✨ Database seeding completed successfully!");
    console.log("\n📝 Test Accounts:");
    console.log(`  Admin: ${adminUser.email} / ${defaultPassword}`);
    for (const t of trainerProfiles) console.log(`  Trainer: ${t.user.email} / ${defaultPassword}`);
    for (const s of seededStudents) console.log(`  Student: ${s.user.email} / ${defaultPassword}`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  } finally {
    await db.$disconnect();
  }
}

seedDatabase();
