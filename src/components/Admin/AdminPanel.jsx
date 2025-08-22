import React, { useState } from "react";
import {
  getUserById,
  updateUserById,
  deleteUserById,
} from "../../api/adminApi";
import "../../index.css";

export default function AdminPanel({ onUserSelect, selectedUser }) {
  const [userId, setUserId] = useState("");
  const [userData, setUserData] = useState(selectedUser || null);
  const [editData, setEditData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleGetUser = async () => {
    setError("");
    try {
      const user = await getUserById(userId);
      setUserData(user);
      setEditData({ username: user.username, email: user.email, password: "" });
      if (onUserSelect) onUserSelect(user);
    } catch {
      setError("Failed to fetch user");
      setUserData(null);
    }
  };

  const handleUpdateUser = async () => {
    setError("");
    try {
      await updateUserById(userId, editData);
      alert("User updated successfully");
      handleGetUser(); // refresh after update
    } catch {
      setError("Failed to update user");
    }
  };

  const handleDeleteUser = async () => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    setError("");
    try {
      await deleteUserById(userId);
      alert("User deleted");
      setUserData(null);
      if (onUserSelect) onUserSelect(null);
      setUserId("");
    } catch {
      setError("Failed to delete user");
    }
  };

  return (
    <section className="admin-panel-container card">
      <h2>Admin Panel</h2>

      <div className="form-grid">
        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button className="btn" onClick={handleGetUser}>
          Get User
        </button>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {userData && (
        <>
          <div className="user-details">
            <h3>User Details</h3>
            <p>ID: {userData.id}</p>
            <p>Username: {userData.username}</p>
            <p>Email: {userData.email}</p>
          </div>

          <h4>Edit User</h4>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Username"
              value={editData.username}
              onChange={(e) => setEditData({ ...editData, username: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={editData.email}
              onChange={(e) => setEditData({ ...editData, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={editData.password}
              onChange={(e) => setEditData({ ...editData, password: e.target.value })}
            />
          </div>
          <div>
            <button className="btn primary" onClick={handleUpdateUser}>
              Update User
            </button>
            <button className="btn danger" onClick={handleDeleteUser}>
              Delete User
            </button>
          </div>
        </>
      )}
    </section>
  );
}
