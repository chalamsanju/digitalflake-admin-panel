import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        email,
        password,
      });
      alert("Registered successfully ✅ Now login");
    } catch {
      alert("User already exists ❌");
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

      <button style={button} onClick={register}>
        Create Account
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
};

const button = {
  width: "100%",
  padding: 15,
  borderRadius: 12,
  background: "linear-gradient(135deg,#16a34a,#22c55e)",
  color: "#fff",
  border: "none",
  fontWeight: "bold",
  fontSize: 16,
  cursor: "pointer",
  boxShadow: "0 12px 25px rgba(34,197,94,0.4)",
};
