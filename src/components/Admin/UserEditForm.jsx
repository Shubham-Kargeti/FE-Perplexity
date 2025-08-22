import React from "react";

export default function UserEditForm({ userData, editData, setEditData, onUpdate, onCancel, onDelete, isUpdating }) {
  return (
    <section className="user-edit-form">
      <h4>Edit User</h4>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Username"
          value={editData.username}
          onChange={(e) => setEditData({ ...editData, username: e.target.value })}
          disabled={isUpdating}
        />
        <input
          type="email"
          placeholder="Email"
          value={editData.email}
          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
          disabled={isUpdating}
        />
        <input
          type="password"
          placeholder="Password"
          value={editData.password}
          onChange={(e) => setEditData({ ...editData, password: e.target.value })}
          disabled={isUpdating}
        />
      </div>
      <div>
        <button className="btn primary" onClick={onUpdate} disabled={isUpdating}>
          Update User
        </button>
        <button className="btn danger" onClick={onDelete} disabled={isUpdating}>
          Delete User
        </button>
        {onCancel && (
          <button className="btn secondary" onClick={onCancel} disabled={isUpdating}>
            Cancel
          </button>
        )}
      </div>
    </section>
  );
}
