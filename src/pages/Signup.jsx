/**
 * File: src/pages/Signup.jsx
 * Purpose: Registration page with custom JS validation (email, 6+ char password,
 *          confirm password match) and Firebase Auth.
 */

import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { formatAuthError } from "../utils/mealHelpers";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/planner" replace />;

  function validate() {
    const next = {};
    if (!email.trim()) next.email = "Email is required.";
    else if (!EMAIL_REGEX.test(email.trim())) next.email = "Enter a valid email address.";

    if (!password) next.password = "Password is required.";
    else if (password.length < 6) next.password = "Password must be at least 6 characters.";

    if (confirm !== password) next.confirm = "Passwords do not match.";
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setAuthError("");
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setSubmitting(true);
    try {
      await signup(email.trim(), password);
      navigate("/planner");
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container page-section auth-page">
      <section className="auth-card">
        <h1 className="page-title">Create Account</h1>
        <p className="page-subtitle">Save favorites and plan your weekly meals.</p>

        {authError && <div className="alert-error" role="alert">{authError}</div>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="signup-email" className="form-label">Email</label>
            <input
              id="signup-email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
            />
            {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="signup-password" className="form-label">Password</label>
            <input
              id="signup-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
            {errors.password && <p className="field-error" role="alert">{errors.password}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="signup-confirm" className="form-label">Confirm Password</label>
            <input
              id="signup-confirm"
              type="password"
              className="form-input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Re-enter password"
            />
            {errors.confirm && <p className="field-error" role="alert">{errors.confirm}</p>}
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login" className="text-link">Log in</Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;
