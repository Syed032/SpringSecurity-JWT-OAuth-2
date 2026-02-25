import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../auth/AuthContext";
import "../styles/auth.css";

interface JwtPayload {
  role: string;
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const auth = useAuth(); // ✅ USE CONTEXT

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        username: email,
        password,
      });

      const token: string = res.data;

      // ✅ SINGLE SOURCE OF TRUTH
      auth.login(token);

      // ✅ Decode ONLY for navigation
      const decoded = jwtDecode<JwtPayload>(token);

      if (decoded.role === "ROLE_ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/user", { replace: true });
      }
    } catch (error) {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-title">Sign In</div>

        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="divider">OR</div>

        {/* GOOGLE OAUTH2 */}
        <a href="http://localhost:8080/oauth2/authorization/google">
          <button className="google-btn">Login with Google</button>
        </a>

        <div className="auth-footer">
          New user? <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}
