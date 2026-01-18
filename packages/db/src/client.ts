import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Missing DATABASE_URL environment variable");
}

// all DB schemas combined for the client
const combinedSchema = { ...schema };

const client = postgres(connectionString);
export const db = drizzle(client, { schema: combinedSchema });
