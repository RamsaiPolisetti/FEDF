import React from "react";

export default function Header({ toggleAdmin, toggleUser }) {
  return (
    <header className="header">
      <h1>EduVault</h1>
      <nav>
        <a href="#categories">Categories</a>
        <a href="#resources">Resources</a>
        <a href="#feedback">Feedback</a>
      </nav>
      <div className="header-buttons">
        <button className="btn btn-outline" onClick={toggleUser}>User Panel</button>
        <button className="btn btn-outline" onClick={toggleAdmin}>Admin Panel</button>
      </div>
    </header>
  );
}
