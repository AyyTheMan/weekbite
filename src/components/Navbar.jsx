/**
 * File: src/components/Navbar.jsx
 * Purpose: Fixed left sidebar navigation rail on desktop (collapses to a clean
 *          top bar on mobile) with live weekly meal meter, country badge, and auth.
 * Props: favoritesCount (number), plannedCount (number)
 */

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { MAX_MEALS_PER_WEEK } from "../utils/mealHelpers";

function Navbar({ favoritesCount = 0, plannedCount = 0 }) {
  const { user, userCountry, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    setMenuOpen(false);
    navigate("/");
  }

  const navClass = (path) =>
    `sidebar-link ${location.pathname === path ? "is-active" : ""}`;

  const weekPercent = Math.min(
    100,
    Math.round((plannedCount / MAX_MEALS_PER_WEEK) * 100)
  );

  return (
    <aside className="sidebar" aria-label="Application navigation">
      <div className="sidebar-top">
        <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">W</span>
          <span className="brand-text">
            <strong>WeekBite</strong>
            <small>Meal Workspace</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div className={`sidebar-body ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Main navigation">
          <p className="sidebar-section-label">Menu</p>
          <ul className="sidebar-nav">
            <li>
              <Link to="/" className={navClass("/")} onClick={() => setMenuOpen(false)}>
                <span>Discover Dishes</span>
              </Link>
            </li>
            <li>
              <Link to="/favorites" className={navClass("/favorites")} onClick={() => setMenuOpen(false)}>
                <span>Favorites</span>
                {user && favoritesCount > 0 && (
                  <span className="sidebar-badge">{favoritesCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to="/planner" className={navClass("/planner")} onClick={() => setMenuOpen(false)}>
                <span>Weekly Timetable</span>
                {user && plannedCount > 0 && (
                  <span className="sidebar-badge">{plannedCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to="/shopping-list" className={navClass("/shopping-list")} onClick={() => setMenuOpen(false)}>
                <span>Grocery Receipt</span>
              </Link>
            </li>
          </ul>
        </nav>

        {user && (
          <div className="sidebar-meter">
            <div className="meter-row">
              <span>Week Filled</span>
              <span className="mono-num">
                {plannedCount}/{MAX_MEALS_PER_WEEK}
              </span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: `${weekPercent}%` }} />
            </div>
            {userCountry && (
              <p className="meter-country">
                Region: <strong>{userCountry}</strong>
              </p>
            )}
          </div>
        )}

        <div className="sidebar-auth">
          {user ? (
            <>
              <p className="sidebar-email" title={user.email}>{user.email}</p>
              <button
                type="button"
                className="btn btn-sidebar-outline btn-block btn-sm"
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <div className="sidebar-auth-btns">
              <Link
                to="/login"
                className="btn btn-sidebar-outline btn-block btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary btn-block btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
