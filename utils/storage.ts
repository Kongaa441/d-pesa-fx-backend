import { Platform } from "react-native";

let SecureStore: any = null;

if (Platform.OS !== "web") {
  SecureStore = require("expo-secure-store");
}

// ==========================
// Save Token
// ==========================

export async function saveToken(token: string) {
  if (Platform.OS === "web") {
    localStorage.setItem("token", token);
    return;
  }

  await SecureStore.setItemAsync("token", token);
}

// ==========================
// Get Token
// ==========================

export async function getToken() {
  if (Platform.OS === "web") {
    return localStorage.getItem("token");
  }

  return await SecureStore.getItemAsync("token");
}

// ==========================
// Delete Token
// ==========================

export async function deleteToken() {
  if (Platform.OS === "web") {
    localStorage.removeItem("token");
    return;
  }

  await SecureStore.deleteItemAsync("token");
}
