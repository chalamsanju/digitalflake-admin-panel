import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <>
      <input
        style={input}
        placeholder="📧 Email address"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        style={input}
        placeholder="🔒 Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={button} onClick={login}>
        Login →
      </button>
    </>
  );
}

const input = {
  width: "100%",
  padding: 15,
  marginBottom: 15,
  borderRadius: 12,
  border: "1px solid #ddd",
  fontSize: 15,
  outline: "none",
};

const button = {
  width: "100%",
  padding: 15,
  borderRadius: 12,
  background: "linear-gradient(135deg,#667eea,#4f46e5)",
  color: "#fff",
  border: "none",
  fontWeight: "bold",
  fontSize: 16,
  cursor: "pointer",
  boxShadow: "0 12px 25px rgba(79,70,229,0.4)",
};
