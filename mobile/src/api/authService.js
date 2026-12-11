import api from "./axios";

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const googleLogin = (idToken) =>
  api.post("/auth/google", { idToken });

export const updateProfile = (data) =>
  api.put("/auth/me", data);
