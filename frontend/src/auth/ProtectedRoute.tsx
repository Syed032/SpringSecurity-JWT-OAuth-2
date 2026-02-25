import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import type { ReactNode } from "react";

const ProtectedRoute = ({
  children,
  role,
}: {
  children: ReactNode;
  role: string;
}) => {
  const { auth } = useAuth();

  if (!auth) return <Navigate to="/" />;

  if (auth.role !== role) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;
