/**
 * File: src/pages/NotFound.jsx
 * Purpose: Simple 404 fallback page shown when the user visits an unknown route.
 * Props: None.
 */

import { Link } from "react-router";

function NotFound() {
  return (
    <main className="workspace-container page-section">
      <section className="status-box" aria-labelledby="not-found-heading">
        <p className="hero-kicker">404</p>
        <h1 id="not-found-heading" className="page-title">
          This page is not on the menu
        </h1>
        <p>
          The link you followed may be broken, or the page might have moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
