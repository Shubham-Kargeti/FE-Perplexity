import React, { useState, useEffect } from "react";
import AdminPanel from "./AdminPanel";
import ClaimList from "../Claims/ClaimList";
import { getClaimsByUserId } from "../../api/adminApi";

export default function AdminDashboard() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [userClaims, setUserClaims] = useState([]);
  const [error, setError] = useState("");

  // Load claims for the selected user
  const loadUserClaims = async (userId) => {
    if (!userId) {
      setUserClaims([]);
      return;
    }
    try {
      const claims = await getClaimsByUserId(userId);
      setUserClaims(claims);
    } catch (err) {
      setError("Failed to load user claims.");
      setUserClaims([]);
    }
  };

  // Called by AdminPanel when a user is selected/fetched
  const handleUserSelect = (user) => {
    setSelectedUser(user);
    loadUserClaims(user.id);
  };

  // Called by ClaimList after claim update/delete to refresh claims
  const handleClaimUpdate = async () => {
    if (selectedUser) {
      await loadUserClaims(selectedUser.id);
    }
  };

  return (
    <div className="admin-dashboard-container">
      {error && <p className="error-msg">{error}</p>}

      <AdminPanel onUserSelect={handleUserSelect} selectedUser={selectedUser} />
      
      {selectedUser && (
        <>
          <h3>Claims for: {selectedUser.username}</h3>
          <ClaimList
            claims={userClaims}
            userRole="admin"
            onClaimUpdate={handleClaimUpdate}
          />
        </>
      )}
    </div>
  );
}
