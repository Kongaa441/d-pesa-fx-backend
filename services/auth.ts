import { apiRequest } from "./api";

type RegisterData = {
  signupSessionId: string;
  nickname: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

type LoginData = {
  email: string;
  password: string;
};

export const registerUser = (data: RegisterData) =>
  apiRequest("/auth/complete-signup", "POST", data);

export const loginUser = (data: LoginData) =>
  apiRequest("/auth/login", "POST", data);

export const getProfile = (token: string) =>
  apiRequest("/auth/profile", "GET", undefined, token);