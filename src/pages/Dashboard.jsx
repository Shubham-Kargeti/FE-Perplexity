import React, { useState, useEffect } from "react";
import {
  getCurrentUser,
  getClaims,
  submitClaim,
  getClaimById,
  updateClaim,
  deleteClaim,
} from "../api/userApi";
import { updateAdminClaim } from "../api/adminApi";
import AdminPanel from "../components/Admin/AdminPanel";
import "../index.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [claims, setClaims] = useState([]);
  const [newClaim, setNewClaim] = useState({
    type: "",
    requested_amount: "",
    description: "",
  });
  const [claimId, setClaimId] = useState("");
  const [editClaimId, setEditClaimId] = useState(null);
  const [editClaimData, setEditClaimData] = useState({});
  const [error, setError] = useState("");

  // Fetch user info on mount
  useEffect(() => {
    async function fetchUser() {
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch {
        setError("Failed to fetch user info. Please login again.");
      }
    }
    fetchUser();
  }, []);

  // Fetch all claims on mount and after updates
  const loadClaims = async () => {
    try {
      const data = await getClaims();
      setClaims(data);
    } catch {
      setError("Failed to fetch claims.");
      setClaims([]);
    }
  };

  useEffect(() => {
    loadClaims();
  }, []);

  // Submit new claim (non-admin only)
  const handleSubmitClaim = async (e) => {
    e.preventDefault();
    if (user?.role === "admin") {
      alert("Admins cannot submit claims.");
      return;
    }

    if (
      !newClaim.type.trim() ||
      !newClaim.requested_amount ||
      !newClaim.description.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await submitClaim({
        type: newClaim.type.trim(),
        requested_amount: Number(newClaim.requested_amount),
        description: newClaim.description.trim(),
      });
      setNewClaim({ type: "", requested_amount: "", description: "" });
      await loadClaims();
    } catch (e) {
      alert("Failed to submit claim");
    }
  };

  // Get claim by ID
  const handleFetchClaimById = async () => {
    if (!claimId) {
      alert("Please enter a claim ID");
      return;
    }
    try {
      const claim = await getClaimById(claimId);
      setClaims([claim]);
    } catch {
      alert("Claim not found");
    }
  };

  // Prepare to edit a claim
  const startEdit = (claim) => {
    setEditClaimId(claim.id);
    setEditClaimData({ ...claim });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditClaimId(null);
    setEditClaimData({});
  };

  // Save edited claim
  const handleSaveEdit = async () => {
    try {
      if (user.role === "admin") {
        await updateAdminClaim(editClaimId, {
          status: editClaimData.status,
          approved_amount: Number(editClaimData.approved_amount || 0),
        });
      } else {
        await updateClaim(editClaimId, {
          type: editClaimData.type.trim(),
          requested_amount: Number(editClaimData.requested_amount),
          description: editClaimData.description.trim(),
        });
      }
      cancelEdit();
      await loadClaims();
    } catch {
      alert("Failed to update claim");
    }
  };

  // Delete claim
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this claim?")) return;
    try {
      await deleteClaim(id);
      if (editClaimId === id) cancelEdit();
      await loadClaims();
    } catch {
      alert("Failed to delete claim");
    }
  };

  if (error) return <div className="error-msg">{error}</div>;
  if (!user) return <div>Loading user info...</div>;

  return (
    <main className="dashboard-container">
      <h1>Welcome, {user.username}</h1>

      {/* Admin Panel */}
      {user.role === "admin" && <AdminPanel />}

      {/* Claim Submission for users only */}
      {user.role !== "admin" && (
        <section className="card">
          <h2>Submit Claim</h2>
          <form onSubmit={handleSubmitClaim} className="form-grid">
            <input
              type="text"
              placeholder="Type"
              value={newClaim.type}
              onChange={(e) =>
                setNewClaim({ ...newClaim, type: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Requested Amount"
              value={newClaim.requested_amount}
              onChange={(e) =>
                setNewClaim({ ...newClaim, requested_amount: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={newClaim.description}
              onChange={(e) =>
                setNewClaim({ ...newClaim, description: e.target.value })
              }
              required
            />
            <button type="submit" className="btn primary">
              Submit
            </button>
          </form>
        </section>
      )}

      {/* Fetch Claim By ID */}
      <section className="card">
        <h2>Fetch Claim By ID</h2>
        <div className="form-grid">
          <input
            type="number"
            placeholder="Claim ID"
            value={claimId}
            onChange={(e) => setClaimId(e.target.value)}
          />
          <button onClick={handleFetchClaimById} className="btn">
            Get Claim
          </button>
          <button onClick={loadClaims} className="btn secondary">
            Reset
          </button>
        </div>
      </section>

      {/* Claim List */}
      <section className="card">
        <h2>Claim List</h2>
        {claims.length === 0 ? (
          <p>No claims found.</p>
        ) : (
          <table className="claims-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Requested Amount</th>
                <th>Approved Amount</th>
                <th>Description</th>
                <th>Status</th>
                <th>User ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((claim) => (
                <tr key={claim.id}>
                  <td>{claim.id}</td>
                  <td>
                    {editClaimId === claim.id ? (
                      <input
                        type="text"
                        value={editClaimData.type || ""}
                        onChange={(e) =>
                          setEditClaimData({
                            ...editClaimData,
                            type: e.target.value,
                          })
                        }
                      />
                    ) : (
                      claim.type
                    )}
                  </td>
                  <td>
                    {editClaimId === claim.id ? (
                      <input
                        type="number"
                        value={editClaimData.requested_amount || ""}
                        onChange={(e) =>
                          setEditClaimData({
                            ...editClaimData,
                            requested_amount: e.target.value,
                          })
                        }
                      />
                    ) : (
                      claim.requested_amount
                    )}
                  </td>
                  <td>
                    {user.role === "admin" && editClaimId === claim.id ? (
                      <input
                        type="number"
                        value={editClaimData.approved_amount || ""}
                        onChange={(e) =>
                          setEditClaimData({
                            ...editClaimData,
                            approved_amount: e.target.value,
                          })
                        }
                      />
                    ) : (
                      claim.approved_amount ?? ""
                    )}
                  </td>
                  <td>
                    {editClaimId === claim.id ? (
                      <input
                        type="text"
                        value={editClaimData.description || ""}
                        onChange={(e) =>
                          setEditClaimData({
                            ...editClaimData,
                            description: e.target.value,
                          })
                        }
                      />
                    ) : (
                      claim.description
                    )}
                  </td>
                  <td>
                    {user.role === "admin" && editClaimId === claim.id ? (
                      <select
                        value={editClaimData.status || "pending"}
                        onChange={(e) =>
                          setEditClaimData({
                            ...editClaimData,
                            status: e.target.value,
                          })
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    ) : (
                      claim.status
                    )}
                  </td>
                  <td>{claim.user_id}</td>
                  <td>
                    {editClaimId === claim.id ? (
                      <>
                        <button
                          className="btn primary"
                          onClick={handleSaveEdit}
                        >
                          Save
                        </button>
                        <button className="btn secondary" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn"
                          onClick={() => startEdit(claim)}
                        >
                          Edit
                        </button>
                        <button className="btn danger" onClick={() => handleDelete(claim.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
