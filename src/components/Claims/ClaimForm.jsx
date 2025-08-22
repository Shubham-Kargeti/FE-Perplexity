import React, { useState } from "react";

export default function ClaimForm({ onSubmit }) {
  const [type, setType] = useState("");
  const [requestedAmount, setRequestedAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!type.trim() || !requestedAmount || !description.trim()) {
      alert("Please fill all fields");
      return;
    }
    onSubmit({ type, requested_amount: Number(requestedAmount), description });
    setType("");
    setRequestedAmount("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      <input
        type="text"
        placeholder="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Requested Amount"
        value={requestedAmount}
        onChange={(e) => setRequestedAmount(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button type="submit" className="btn primary">
        Submit Claim
      </button>
    </form>
  );
}
