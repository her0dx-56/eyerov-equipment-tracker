
import React from "react";

import { UserCircle } from "lucide-react";

export default function Header({
  title,
  isConnected,
  onLoginClick,
}) {
  return (
    <header className="topbar">

      {/* Page Title */}
      <div>
        <div className="eyebrow">
          EYEROV / EQUIPMENT MANAGEMENT
        </div>

        <h1>
          {title === "Equipment"
            ? "Equipment Tracker"
            : title}
        </h1>

        <p className="subtitle">
          Monitor and manage your ROV equipment in real-time.
        </p>
      </div>

      {/* Header Actions */}
      <div className="topbar-actions">

        <div className="connection-pill">
          <span className="connection-dot" />

          <b>
            {isConnected
              ? "Live Updates ON"
              : "Live Updates OFF"}
          </b>
        </div>

        <button
          className="account-button"
          onClick={onLoginClick}
        >
          <UserCircle size={17} />
          <span>Login</span>
        </button>

      </div>

    </header>
  );
}
