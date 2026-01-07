import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div style={container}>
      <Navbar />
      <main style={content}>{children}</main>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#667eea,#764ba2)",
};

const content = {
  paddingTop: 160,
  display: "flex",
  justifyContent: "center",
  paddingBottom: 80,
};
