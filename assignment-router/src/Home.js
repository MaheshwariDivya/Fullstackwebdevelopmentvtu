import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f6d365, #fda085)",
      fontFamily: "Arial"
    }}>
      <div style={{
        textAlign: "center",
        background: "white",
        padding: "50px",
        borderRadius: "20px",
        boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
      }}>
        <h1 style={{ color: "#ff6f61" }}>🌟 My Internship Assignments 🌟</h1>

        <Link to="/weather">
          <button style={btnGreen}>Weather Dashboard</button>
        </Link>

        <Link to="/tasks">
          <button style={btnBlue}>Task List</button>
        </Link>

        <Link to="/signup">
          <button style={btnOrange}>Signup Form</button>
        </Link>
      </div>
    </div>
  );
}

const btnGreen = {
  margin: "10px",
  padding: "12px 25px",
  background: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

const btnBlue = {
  ...btnGreen,
  background: "#2196F3"
};

const btnOrange = {
  ...btnGreen,
  background: "#FF9800"
};

export default Home;