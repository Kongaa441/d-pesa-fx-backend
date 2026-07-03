import { apiRequest } from "./api";

export const registerUser = (data: any) =>
  apiRequest("/auth/signup", "POST", data);

export const loginUser = (data: any) =>
  apiRequest("/auth/login", "POST", data);

export const getProfile = (token: string) =>
  apiRequest("/auth/profile", "GET", undefined, token);





