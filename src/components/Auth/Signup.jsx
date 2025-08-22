
import React, { useState } from "react";
import { createUser } from "../../api/userApi";
import { useNavigate } from "react-router-dom";
import "../../CSS/Signup.css";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createUser(form);
      alert("User created! Please log in.");
      navigate("/login");
    } catch (err) {
      const errMsg = err?.response?.data?.detail || "Failed to create user";
      setError(errMsg);
    }
  };

  return (
    <div className="signup-card">
      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Sign Up</h2>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          type="email"
        />
        <input
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          type="password"
        />
        <button type="submit" className="signup-btn">Sign Up</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="signup-footer">
        Already have an account?{" "}
        <a href="#" onClick={e => {e.preventDefault(); navigate("/login");}}>Login here</a>
      </div>
    </div>
  );
}
