import React, { useState } from "react";
import { X, LockKeyhole, LogIn } from "lucide-react";

export default function LoginModal({ onClose, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) return;

    onLogin({
      email,
    });

    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal login-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div className="login-icon">
              <LockKeyhole size={22} />
            </div>

            <h2>Welcome Back</h2>
            <p>Sign in to your EyeROV workspace.</p>
          </div>

          <button type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Email Address
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <button type="submit" className="login-submit">
            <LogIn size={17} />
            Sign In
          </button>
        </form>

        <p className="login-note">
          Demo interface — authentication is not connected.
        </p>
      </div>
    </div>
  );
}