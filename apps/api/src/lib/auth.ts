import { betterAuth } from "better-auth";
import { expo } from "@better-auth/expo";

import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@repo/db/client";
import * as schema from "@repo/db/schemas";
import { bearer } from "better-auth/plugins";

if (!Bun.env.BETTER_AUTH_SECRET) {
  throw new Error("BETTER_AUTH_SECRET is required");
}

if (!Bun.env.BETTER_AUTH_URL) {
  throw new Error("BETTER_AUTH_URL is required");
}

const authOptions = {
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:5000", // API URL
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { ...schema },
  }),
  user: {
    additionalFields: {
      role: {
        type: "string" as const,
        defaultValue: "client",
      },
      trainerId: {
        type: "string" as const,
        required: false, // It's nullable in your DB, so it's not required here
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,

    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
      strategy: "jwe" as const,
    },
  },
  rateLimit: {
    enabled: true,
    window: 60, // 1 minute
    max: 10, // 10 requests per minute
  },
  plugins: [bearer(), expo()],
  trustedOrigins: [
    process.env.FRONTEND_URL || "http://localhost:3000",
    "exp://192.168.1.13:8081",
    "exp://192.168.100.7:8081",
  ], //web and mobile
};

export const auth = (globalThis as any).auth || betterAuth(authOptions);

if (process.env.NODE_ENV !== "production") {
  (globalThis as any).auth = auth;
}

export type Auth = typeof auth;
