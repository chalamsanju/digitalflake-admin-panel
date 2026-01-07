import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function AuthPage() {
  const [tab, setTab] = useState("login");

  return (
    <div style={container}>
      <div style={blobLeft} />
      <div style={blobRight} />

      <div style={card}>
        <h1 style={logo}>Digitalflake</h1>
        <p style={subtitle}>Admin Panel Access</p>

        <div style={tabs}>
          <button
            onClick={() => setTab("login")}
            style={tab === "login" ? activeTab : tabBtn}
          >
            Login
          </button>
          <button
            onClick={() => setTab("register")}
            style={tab === "register" ? activeTab : tabBtn}
          >
            Register
          </button>
        </div>

        <div style={{ marginTop: 30 }}>
          {tab === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#667eea,#764ba2)",
  position: "relative",
  overflow: "hidden",
};

const blobLeft = {
  position: "absolute",
  width: 320,
  height: 320,
  background: "rgba(255,255,255,0.15)",
  filter: "blur(120px)",
  top: "15%",
  left: "10%",
};

const blobRight = {
  position: "absolute",
  width: 320,
  height: 320,
  background: "rgba(255,255,255,0.15)",
  filter: "blur(120px)",
  bottom: "15%",
  right: "10%",
};

const card = {
  width: 450,
  padding: "40px",
  borderRadius: 24,
  background: "rgba(255,255,255,0.96)",
  boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
  textAlign: "center",
  zIndex: 2,
};

const logo = {
  margin: 0,
  fontSize: 36,
  fontWeight: 800,
  color: "#4f46e5",
};

const subtitle = {
  marginTop: 8,
  marginBottom: 30,
  color: "#6b7280",
};

const tabs = {
  display: "flex",
  background: "#eef2ff",
  borderRadius: 14,
  overflow: "hidden",
};

const tabBtn = {
  flex: 1,
  padding: 14,
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
  background: "transparent",
  fontSize: 15,
};

const activeTab = {
  ...tabBtn,
  background: "#4f46e5",
  color: "#fff",
};
