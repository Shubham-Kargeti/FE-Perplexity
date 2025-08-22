import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main style={{ textAlign: "center", padding: "4rem" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you’re looking for does not exist.</p>
      <button onClick={() => navigate("/")}>Go to Home</button>
    </main>
  );
}
