import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

export default function Product() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const load = async () => {
    const res = await api.get("/product");
    setList(res.data);
  };

  const add = async () => {
    if (!name.trim() || !price) return;
    await api.post("/product", {
      name: name.trim(),
      price: Number(price),
    });
    setName("");
    setPrice("");
    load();
  };

  const del = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/product/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Layout>
      <div style={card}>
        <h2>Product</h2>

        <input
          style={input}
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={input}
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button style={button} onClick={add}>
          Add Product
        </button>

        <ul>
          {list.length === 0 && <p>No products yet</p>}

          {list.map((p) => (
            <li key={p._id} style={item}>
              {p.name} – ₹{p.price}
              <button style={delBtn} onClick={() => del(p._id)}>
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
