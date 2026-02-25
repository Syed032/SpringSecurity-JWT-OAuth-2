import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { jwtDecode } from "jwt-decode";

export default function AdminDashboard() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  if (!auth || auth.role !== "ROLE_ADMIN") {
    navigate("/");
    return null;
  }

  const decoded: any = jwtDecode(auth.token);

  const expiryTime = decoded.exp
    ? new Date(decoded.exp * 1000).toLocaleString()
    : "N/A";

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Admin Dashboard</h2>

        <p><b>Email:</b> {auth.username}</p>
        <p><b>Role:</b> {auth.role}</p>
        <p><b>Login Method:</b> {decoded.loginType ?? "NORMAL"}</p>
        <p><b>Token Expiry:</b> {expiryTime}</p>

        <label><b>JWT Token</b></label>
        <textarea readOnly value={auth.token} style={styles.tokenBox} />

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#eef2f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "8px",
    width: "450px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },
  tokenBox: {
    width: "100%",
    height: "110px",
    marginTop: "8px",
    fontSize: "12px",
  },
  logoutBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    background: "#1e88e5",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
