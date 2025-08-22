import React, { useState } from "react";
import { updateAdminClaim } from "../../api/adminApi";
import { updateClaim, deleteClaim } from "../../api/userApi";

export default function ClaimList({
  claims,
  userRole,
  onClaimUpdate,
}) {
  const [editClaimId, setEditClaimId] = useState(null);
  const [editClaimData, setEditClaimData] = useState({});

  const startEdit = (claim) => {
    setEditClaimId(claim.id);
    setEditClaimData({ ...claim });
  };

  const cancelEdit = () => {
    setEditClaimId(null);
    setEditClaimData({});
  };

  const handleSave = async () => {
    try {
      if (userRole === "admin") {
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
      if (onClaimUpdate) {
        await onClaimUpdate();
      }
    } catch {
      alert("Failed to update claim");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this claim?")) return;
    try {
      if (userRole === "admin") {
        // Admin deletion via user endpoint assumed
        await deleteClaim(id);
      } else {
        await deleteClaim(id);
      }
      if (editClaimId === id) cancelEdit();
      if (onClaimUpdate) {
        await onClaimUpdate();
      }
    } catch {
      alert("Failed to delete claim");
    }
  };

  return (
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
        {claims.length === 0 ? (
          <tr>
            <td colSpan="8" style={{ textAlign: "center" }}>
              No claims found.
            </td>
          </tr>
        ) : (
          claims.map((claim) => (
            <tr key={claim.id}>
              <td>{claim.id}</td>
              <td>
                {editClaimId === claim.id ? (
                  <input
                    type="text"
                    value={editClaimData.type || ""}
                    onChange={(e) =>
                      setEditClaimData({ ...editClaimData, type: e.target.value })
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
                      setEditClaimData({ ...editClaimData, requested_amount: e.target.value })
                    }
                  />
                ) : (
                  claim.requested_amount
                )}
              </td>
              <td>
                {userRole === "admin" && editClaimId === claim.id ? (
                  <input
                    type="number"
                    value={editClaimData.approved_amount || ""}
                    onChange={(e) =>
                      setEditClaimData({ ...editClaimData, approved_amount: e.target.value })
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
                      setEditClaimData({ ...editClaimData, description: e.target.value })
                    }
                  />
                ) : (
                  claim.description
                )}
              </td>
              <td>
                {userRole === "admin" && editClaimId === claim.id ? (
                  <select
                    value={editClaimData.status || "pending"}
                    onChange={(e) =>
                      setEditClaimData({ ...editClaimData, status: e.target.value })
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
                    <button className="btn primary" onClick={handleSave}>
                      Save
                    </button>
                    <button className="btn secondary" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn" onClick={() => startEdit(claim)}>
                      Edit
                    </button>
                    <button className="btn danger" onClick={() => handleDelete(claim.id)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
