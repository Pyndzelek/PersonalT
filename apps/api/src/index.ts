import { db } from "@repo/db/client";
import app from "./app";

Bun.serve({
  port: Bun.env.PORT,
  fetch: app.fetch,
});

console.log(`Server running on port ${Bun.env.PORT}`);

async function checkDatabase(retries = 3) {
  console.log("Checking database connection...");
  while (retries > 0) {
    try {
      await db.query.user.findFirst();
      console.log("✅ Database connection established.");
      return;
    } catch (error) {
      retries -= 1;
      console.error(
        `⚠️ DB Connection failed. Retrying... (${retries} attempts left)`,
      );
      if (retries === 0) {
        console.error("❌ Final Database connection failure:", error);
        process.exit(1);
      }
      await new Promise((res) => setTimeout(res, 2000));
    }
  }
}

await checkDatabase();
