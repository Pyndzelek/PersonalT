import { hc } from "hono/client";
import type { AppType } from "../../../api/src/app";
import * as SecureStore from "expo-secure-store";

const API_URL = "http://192.168.100.7:5000";

export const apiClient = hc<AppType>(API_URL, {
  fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
    // 1. Retrieve the token managed by our authClient interceptor
    const token = await SecureStore.getItemAsync("app_bearer_token");
    console.log("Injecting token into API request:", token);

    // 2. Clone headers to avoid mutating the original object
    const headers = new Headers(init?.headers);

    // 3. Inject the Bearer token for your backend authMiddleware
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    // 4. Execute the standard fetch with authenticated headers
    return fetch(input, {
      ...init,
      headers,
    });
  },
});
