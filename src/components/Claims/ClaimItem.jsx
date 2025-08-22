import React from "react";

export default function ClaimItem({ claim }) {
  return (
    <div>
      <h3>Claim #{claim.id}</h3>
      <p>Type: {claim.type}</p>
      <p>Requested Amount: {claim.requested_amount}</p>
      <p>Approved Amount: {claim.approved_amount}</p>
      <p>Description: {claim.description}</p>
      <p>Status: {claim.status}</p>
      <p>User ID: {claim.user_id}</p>
    </div>
  );
}
