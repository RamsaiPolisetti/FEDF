import React, { useState } from "react";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  return (
    <section id="feedback" className="feedback">
      <h2>Give Feedback</h2>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} onClick={() => setRating(s)} className={rating >= s ? "active" : ""}>★</span>
        ))}
      </div>
      <textarea
        placeholder="Write your feedback..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button className="btn-primary" onClick={() => alert("Feedback submitted!")}>
        Submit
      </button>
    </section>
  );
}
