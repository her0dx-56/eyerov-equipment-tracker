import React from "react";

import {
  LayoutDashboard,
  Radio,
  User,
} from "lucide-react";

export default function Sidebar({
  activePage,
  setActivePage,
}) {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="brand">
        <div className="brand-mark">
          E
        </div>

        <span>EyeROV</span>
      </div>

      <div className="side-rule" />

      {/* Navigation */}
      <nav className="nav-list">

        <button
          className={`nav-link ${
            activePage === "Equipment" ? "selected" : ""
          }`}
          onClick={() => setActivePage("Equipment")}
        >
          <LayoutDashboard size={18} />
          <span>Equipment</span>
        </button>

        <button
          className={`nav-link ${
            activePage === "Live Updates" ? "selected" : ""
          }`}
          onClick={() => setActivePage("Live Updates")}
        >
          <Radio size={18} />
          <span>Live Updates</span>
        </button>

        <div className="nav-separator" />

        <button
          className="nav-link"
          onClick={() => setActivePage("Login")}
        >
          <User size={18} />
          <span>Login</span>
        </button>

      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-bottom">
        <span>EyeROV · 2026</span>
      </div>

    </aside>
  );
}