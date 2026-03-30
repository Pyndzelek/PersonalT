import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

//This is globally defined better auth client - it basicly does all the magic of authentication

// Use your actual backend URL(with computer's ip adress) here if you want to test an app on a physical device
// Example: "http://192.168.1.100:5000"
const API_URL = "http://192.168.100.7:5000/";

//Jak kiedyś bede sprawdzac  trener/klient to trzeba bedzie  <typeof auth> zaimportowac z api

export const authClient = createAuthClient({
  baseURL: API_URL,
  plugins: [
    expoClient({
      scheme: "mobile", // Must match scheme in app.json
      storagePrefix: "myapp",
      storage: SecureStore,
      cookiePrefix: "better-auth",
    }),
  ],
  fetchOptions: {
    // Intercept successful auth requests to securely store the Bearer token
    onSuccess: async (ctx) => {
      const token = ctx.response.headers.get("set-auth-token");
      console.log("Auth, Token:", token);
      if (token) {
        await SecureStore.setItemAsync("app_bearer_token", token);
      }
      if (ctx.request.url.toString().includes("/sign-out")) {
        await SecureStore.deleteItemAsync("app_bearer_token");
      }
    },
  },
});

export const { useSession } = authClient;
