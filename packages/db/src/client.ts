import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
console.log(
  `Initializing DB client with: ${connectionString?.split("@")[1] || "UNDEFINED"}`,
);

if (!connectionString) {
  throw new Error("Missing DATABASE_URL environment variable");
}

// all DB schemas combined for the client
const combinedSchema = { ...schema };

const client = postgres(connectionString, {
  prepare: false,
  ssl: "require",
});
export const db = drizzle(client, { schema: combinedSchema });
