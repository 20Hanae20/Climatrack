#!/usr/bin/env tsx
/**
 * Simple migration helper: read tables from a SQLite (Prisma) file and insert into MongoDB collections.
 *
 * Notes:
 * - This is intended as a convenience script for small/one-off migrations. Review output before using in production.
 * - Install prerequisites: `npm install better-sqlite3` (native build) or adjust to use `sqlite3`.
 * - Run with: `MONGODB_URI="mongodb://localhost:27017/school-management" npx tsx scripts/migrate-prisma-to-mongo.ts --sqlite prisma/dev.db`
 */

import fs from "fs";
import path from "path";
import Database from "better-sqlite3";
import mongoose from "mongoose";

type AnyRow = { [k: string]: any };

function parseArgs() {
  const args = process.argv.slice(2);
  const out: any = { sqlite: "prisma/dev.db" };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--sqlite" && args[i + 1]) {
      out.sqlite = args[i + 1];
      i++;
    }
    if (a === "--help" || a === "-h") {
      out.help = true;
    }
  }
  return out;
}

async function main() {
  const argv = parseArgs();
  if (argv.help) {
    console.log(
      "Usage: migrate-prisma-to-mongo.ts [--sqlite <path-to-sqlite-file>]"
    );
    process.exit(0);
  }

  const sqlitePath = path.resolve(process.cwd(), argv.sqlite);
  if (!fs.existsSync(sqlitePath)) {
    console.error("SQLite file not found at", sqlitePath);
    process.exit(1);
  }

  const mongoUri =
    process.env.MONGODB_URI || "mongodb://localhost:27017/school-management";
  console.log("Connecting to MongoDB:", mongoUri);
  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");

  const db = new Database(sqlitePath, { readonly: true });
  try {
    const tables: string[] = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
      )
      .all()
      .map((r) => r.name);
    console.log("Found tables in sqlite:", tables.join(", "));

    // Define a conservative list of tables we expect, but migrate any table found.
    for (const table of tables) {
      console.log(`\n--- Migrating table: ${table}`);
      const rows: AnyRow[] = db.prepare(`SELECT * FROM "${table}"`).all();
      console.log(`  ${rows.length} rows found`);
      if (rows.length === 0) continue;

      // Transform rows: move id to originalId and convert ISO-like strings to Date for common fields
      const docs = rows.map((r) => {
        const doc: AnyRow = { ...r };
        if (doc.id !== undefined) {
          doc.originalId = String(doc.id);
          delete doc.id;
        } else if (doc.ID !== undefined) {
          doc.originalId = String(doc.ID);
          delete doc.ID;
        }
        // common date fields
        for (const k of ["createdAt", "updatedAt", "timestamp", "date"]) {
          if (doc[k] && typeof doc[k] === "string") {
            const d = new Date(doc[k]);
            if (!isNaN(d.getTime())) doc[k] = d;
          }
        }
        doc.migratedAt = new Date();
        return doc;
      });

      const collName = table.replace(/\W+/g, "_").toLowerCase();
      if (!mongoose.connection.db) {
        throw new Error("MongoDB connection not established");
      }
      const coll = mongoose.connection.db.collection(collName);
      // insert in batches
      const batchSize = 500;
      for (let i = 0; i < docs.length; i += batchSize) {
        const batch = docs.slice(i, i + batchSize);
        await coll.insertMany(batch);
        console.log(`  inserted ${i + batch.length}/${docs.length}`);
      }
    }

    console.log(
      "\nMigration complete. Review MongoDB collections before deleting source data."
    );
  } catch (err) {
    console.error("Migration error:", err);
    process.exitCode = 1;
  } finally {
    db.close();
    await mongoose.disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
