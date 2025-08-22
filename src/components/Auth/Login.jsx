import React, { useState } from "react";
import { loginUser } from "../../api/userApi";
import { useNavigate } from "react-router-dom";
import "../../CSS/Login.css"

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { access_token } = await loginUser(email, password);
      localStorage.setItem("token", access_token);
      if (onLogin) onLogin(access_token);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-card">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">Login</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <div className="login-footer">
        Don’t have an account?{" "}
        <a
          href="#"
          onClick={e => { e.preventDefault(); navigate("/signup"); }}
        >
          Signup here
        </a>
      </div>
    </div>
  );
}
