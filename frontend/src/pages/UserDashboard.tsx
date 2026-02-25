import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { jwtDecode } from "jwt-decode";

export default function UserDashboard() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  if (!auth) {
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
        <h2>User Dashboard</h2>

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
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "8px",
    width: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  tokenBox: {
    width: "100%",
    height: "100px",
    marginTop: "8px",
    fontSize: "12px",
  },
  logoutBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    background: "#e53935",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
