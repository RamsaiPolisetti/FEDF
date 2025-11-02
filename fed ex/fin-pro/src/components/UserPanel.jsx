import React, { useState } from "react";

export default function UserPanel({ sendRequest }) {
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
    sendRequest(form);
    setForm({ title: "", description: "", type: "" });
  };

  return (
    <section className="admin user-panel">
      <h2>User Panel — Request a New Book</h2>
      <p>Submit your book/resource suggestion to the admin for approval.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book Title"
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
          placeholder="Type (e.g., Textbook, Paper)"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />
        <button type="submit" className="btn-primary">Send Request</button>
      </form>
    </section>
  );
}
