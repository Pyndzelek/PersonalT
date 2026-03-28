import { hc } from "hono/client";
import type { AppType } from "../../../api/src/app";

const apiUrl = "http://192.168.100.7:5000";

if (!apiUrl) {
  throw new Error("Missing NEXT_PUBLIC_API_URL environment variable");
}

export const client = hc<AppType>(apiUrl, {
  fetch: (input: RequestInfo | URL, init?: RequestInit) => {
    return fetch(input, {
      ...init,
      credentials: "include",
    });
  },
});
