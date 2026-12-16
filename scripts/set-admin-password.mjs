#!/usr/bin/env node
/**
 * Set (or reset) an admin password.
 *
 *   npm run db:password -- admin@aksharkala.com "new-password"
 */
import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

const [emailArg, passwordArg] = process.argv.slice(2);
const email = (emailArg || process.env.ADMIN_EMAIL || "").toLowerCase().trim();
const password = passwordArg || process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error('Usage: npm run db:password -- <email> "<password>"');
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is missing.");
  process.exit(1);
}

const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });

const run = async () => {
  await client.connect();
  const admins = client.db(process.env.MONGODB_DB || "aksharkala").collection("admin_users");
  const result = await admins.updateOne(
    { email },
    { $set: { password_hash: await bcrypt.hash(password, 10), updated_at: new Date() } }
  );
  if (result.matchedCount === 0) {
    console.error(`No admin found for ${email}. Create one with: npm run db:init`);
    process.exitCode = 1;
  } else {
    console.log(`Password updated for ${email}`);
  }
};

run()
  .catch((err) => {
    console.error("Failed:", err);
    process.exitCode = 1;
  })
  .finally(() => client.close());
