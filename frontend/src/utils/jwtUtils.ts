import { jwtDecode } from "jwt-decode";

export interface JwtPayload {
  sub: string;
  role: string;
  exp: number;
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function getUserFromToken(): JwtPayload | null {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
}

export function isTokenExpired(): boolean {
  const user = getUserFromToken();
  if (!user) return true;

  return user.exp * 1000 < Date.now();
}

export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/";
}
