import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to Nagarro Insurance App</h1>
      <p>Your one-stop solution for managing insurance claims.</p>
      <div style={{ marginTop: "2rem" }}>
        <button onClick={() => navigate("/login")} style={{ marginRight: "1rem" }}>
          Login
        </button>
        <button onClick={() => navigate("/signup")}>Sign Up</button>
      </div>
    </main>
  );
}
