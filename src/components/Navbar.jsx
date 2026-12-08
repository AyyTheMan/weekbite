/**
 * File: src/components/Navbar.jsx
 * Purpose: Top navigation bar with page links, counts, and Login/Logout buttons.
 * Props: favoritesCount (number), plannedCount (number)
 */

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function Navbar({ favoritesCount = 0, plannedCount = 0 }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    setMenuOpen(false);
    navigate("/");
  }

  const navClass = (path) =>
    `nav-link ${location.pathname === path ? "is-active" : ""}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">W</span>
          <span className="brand-name">WeekBite</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={`nav-shell ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <ul className="nav-links">
            <li>
              <Link to="/" className={navClass("/")} onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/favorites" className={navClass("/favorites")} onClick={() => setMenuOpen(false)}>
                Favorites {user && favoritesCount > 0 && <span className="nav-count">{favoritesCount}</span>}
              </Link>
            </li>
            <li>
              <Link to="/planner" className={navClass("/planner")} onClick={() => setMenuOpen(false)}>
                Meal Planner {user && plannedCount > 0 && <span className="nav-count">{plannedCount}</span>}
              </Link>
            </li>
            <li>
              <Link to="/shopping-list" className={navClass("/shopping-list")} onClick={() => setMenuOpen(false)}>
                Shopping List
              </Link>
            </li>
          </ul>

          <div className="nav-auth">
            {user ? (
              <>
                <span className="user-pill">{user.email}</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm" onClick={() => setMenuOpen(false)}>
                  Log in
                </Link>
                <Link to="/signup" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
