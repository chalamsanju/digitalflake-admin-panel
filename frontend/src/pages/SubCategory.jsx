import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

export default function SubCategory() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const load = async () => {
    const res = await api.get("/subcategory");
    setList(res.data);
  };

  const add = async () => {
    if (!name.trim() || !category.trim()) return;
    await api.post("/subcategory", {
      name: name.trim(),
      category: category.trim(),
    });
    setName("");
    setCategory("");
    load();
  };

  const del = async (id) => {
    if (!window.confirm("Delete this subcategory?")) return;
    await api.delete(`/subcategory/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Layout>
      <div style={card}>
        <h2>SubCategory</h2>

        <input
          style={input}
          placeholder="SubCategory name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={input}
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button style={button} onClick={add}>
          Add SubCategory
        </button>

        <ul>
          {list.length === 0 && <p>No subcategories yet</p>}

          {list.map((s) => (
            <li key={s._id} style={item}>
              {s.name} – {s.category}
              <button style={delBtn} onClick={() => del(s._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}

/* ---------- STYLES ---------- */

const card = {
  width: 420,
  background: "#fff",
  padding: 30,
  borderRadius: 16,
  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
};

const input = {
  width: "100%",
  padding: 12,
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #ddd",
};

const button = {
  width: "100%",
  padding: 12,
  borderRadius: 8,
  background: "#667eea",
  color: "#fff",
  border: "none",
  fontWeight: "bold",
};

const item = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 0",
};

const delBtn = {
  padding: "4px 10px",
  borderRadius: 6,
  background: "#fee2e2",
  color: "#b91c1c",
  border: "none",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: "bold",
};
