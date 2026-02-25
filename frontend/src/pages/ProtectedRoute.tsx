import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  role: string;
  children: ReactNode;
}

export default function ProtectedRoute({
  role,
  children,
}: ProtectedRouteProps) {
  const auth = useAuth();

  // 🚫 Not logged in
  if (!auth.token || !auth.user) {
    return <Navigate to="/" replace />;
  }

  const { role: userRole, exp } = auth.user;

  // ⏰ Token expired
  if (exp && exp * 1000 < Date.now()) {
    auth.logout();
    return <Navigate to="/" replace />;
  }

  // 🚫 Role mismatch
  if (userRole !== role) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
