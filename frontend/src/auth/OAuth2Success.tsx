import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "./AuthContext";

interface JwtPayload {
  role: string;
  exp?: number;
}

export default function OAuth2Success() {
  const navigate = useNavigate();
  const auth = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      navigate("/");
      return;
    }

    auth.login(token);

    const decoded = jwtDecode<JwtPayload>(token);

    if (decoded.role === "ROLE_ADMIN") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/user", { replace: true });
    }
  }, []);

  return <h3 style={{ textAlign: "center" }}>Signing you in…</h3>;
}
