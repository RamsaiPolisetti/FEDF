import React, { useState } from "react";

export default function AdminPanel({ addResource, requests = [], approve, deny }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.type) {
      alert("Please fill in all fields!");
      return;
    }
    addResource(form);
    setForm({ title: "", description: "", type: "" });
  };

  return (
    <section className="admin">
      <h2>Admin Panel</h2>

      {/* Upload New Resource */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Type"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />
        <button type="submit" className="btn-primary">Add Resource</button>
      </form>

      {/* Pending Requests */}
      {requests.length > 0 ? (
        <div className="requests-section">
          <h3>Pending User Requests</h3>
          {requests.map((r) => (
            <div key={r.id} className="request-item">
              <p><strong>{r.title}</strong> — {r.type}</p>
              <p>{r.description}</p>
              <div className="request-buttons">
                <button className="btn-primary" onClick={() => approve(r.id)}>
                  Approve ✅
                </button>
                <button className="btn btn-danger" onClick={() => deny(r.id)}>
                  Deny ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ marginTop: "1rem" }}>No pending requests.</p>
      )}
    </section>
  );
}
