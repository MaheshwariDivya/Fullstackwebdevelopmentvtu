import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #ff9a9e, #fad0c4)"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px",
        textAlign: "center"
      }}>
        <h1>📂 Folder Architect</h1>

        <Link to="/folder">
          <button style={{
            padding: "12px 25px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}>
            Open Folder System
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;