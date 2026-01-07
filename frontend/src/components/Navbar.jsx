import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [hover, setHover] = useState(null);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav style={nav}>
      <div style={inner}>
        {/* LOGO */}
        <h1 style={logo}>Digitalflake</h1>

        {/* MENU */}
        <div style={menu}>
          {[
            { name: "Home", path: "/home" },
            { name: "Category", path: "/category" },
            { name: "SubCategory", path: "/subcategory" },
            { name: "Product", path: "/product" },
          ].map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onMouseEnter={() => setHover(item.name)}
              onMouseLeave={() => setHover(null)}
              style={({ isActive }) => ({
                ...link,
                ...(isActive ? activeLink : {}),
                ...(hover === item.name && !isActive ? hoverLink : {}),
              })}
            >
              {item.name}
            </NavLink>
          ))}

          <button
            onClick={logout}
            onMouseEnter={() => setHover("logout")}
            onMouseLeave={() => setHover(null)}
            style={{
              ...logoutBtn,
              ...(hover === "logout" ? logoutHover : {}),
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ---------------- STYLES ---------------- */

const nav = {
  position: "fixed",
  top: 0,
  width: "100%",
  backdropFilter: "blur(16px)",
  background: "rgba(255,255,255,0.88)",
  boxShadow: "0 18px 45px rgba(0,0,0,0.22)",
  zIndex: 1000,
};

const inner = {
  maxWidth: 1400,
  margin: "0 auto",
  height: 86,                 // 🔥 taller navbar
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 40px",
};

const logo = {
  fontSize: 32,               // 🔥 BIG LOGO
  fontWeight: 900,
  letterSpacing: 0.5,
  background: "linear-gradient(135deg,#4f46e5,#9333ea)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const menu = {
  display: "flex",
  alignItems: "center",
  gap: 22,                    // 🔥 more spacing
};

const link = {
  textDecoration: "none",
  padding: "12px 22px",
  borderRadius: 16,
  fontSize: 17,               // 🔥 BIGGER TEXT
  fontWeight: 700,
  color: "#374151",
  transition: "all 0.35s ease",
};

const hoverLink = {
  background: "rgba(99,102,241,0.15)",
};

const activeLink = {
  background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
  color: "#fff",
  boxShadow: "0 14px 32px rgba(99,102,241,0.55)",
};

const logoutBtn = {
  marginLeft: 18,
  padding: "12px 26px",
  borderRadius: 18,
  border: "none",
  fontSize: 16,
  background: "#ef4444",
  color: "#fff",
  fontWeight: 800,
  cursor: "pointer",
  transition: "all 0.35s ease",
};

const logoutHover = {
  transform: "scale(1.07)",
  boxShadow: "0 16px 36px rgba(239,68,68,0.6)",
};
