import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Home() {
  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    category: 0,
    subcategory: 0,
    product: 0,
  });

  useEffect(() => {
    const loadCounts = async () => {
      const [c, s, p] = await Promise.all([
        api.get("/category"),
        api.get("/subcategory"),
        api.get("/product"),
      ]);

      setCounts({
        category: c.data.length,
        subcategory: s.data.length,
        product: p.data.length,
      });
    };

    loadCounts();
  }, []);

  return (
    <Layout>
      <div style={container}>
        <div style={card}>
          <h1 style={title}>Dashboard</h1>
          <p style={subtitle}>Manage your data efficiently</p>

          <div style={grid}>
            <Box
              icon="📂"
              title="Categories"
              count={counts.category}
              onClick={() => navigate("/category")}
            />
            <Box
              icon="🧩"
              title="SubCategories"
              count={counts.subcategory}
              onClick={() => navigate("/subcategory")}
            />
            <Box
              icon="📦"
              title="Products"
              count={counts.product}
              onClick={() => navigate("/product")}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

/* ---------- COMPONENT ---------- */
function Box({ icon, title, count, onClick }) {
  return (
    <div onClick={onClick} style={box}>
      <div style={iconStyle}>{icon}</div>
      <h3>{title}</h3>
      <p style={countStyle}>{count} items</p>
    </div>
  );
}

/* ---------- STYLES ---------- */
const container = {
  display: "flex",
  justifyContent: "center",
};

const card = {
  width: 760,
  padding: 55,
  borderRadius: 26,
  background: "rgba(255,255,255,0.96)",
  boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
  textAlign: "center",
};

const title = { fontSize: 36, fontWeight: 800 };
const subtitle = { color: "#6b7280", marginBottom: 40 };

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3,1fr)",
  gap: 26,
};

const box = {
  padding: 30,
  borderRadius: 20,
  cursor: "pointer",
  background: "linear-gradient(135deg,#eef2ff,#ffffff)",
  boxShadow: "0 18px 40px rgba(79,70,229,0.25)",
};

const iconStyle = { fontSize: 40 };
const countStyle = { color: "#4f46e5", fontWeight: "bold" };
