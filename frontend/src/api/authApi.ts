import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

export const login = async (email: string, password: string) => {
  const res = await API.post("/auth/login", {
    username: email,
    password,
  });
  return res.data; // JWT token
};

export const googleLogin = () => {
  window.location.href =
    "http://localhost:8080/oauth2/authorization/google";
};

export default API;
