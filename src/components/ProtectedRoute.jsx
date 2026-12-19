/**
 * File: src/components/ProtectedRoute.jsx
 * Purpose: Guards private pages (Favorites, Meal Planner, Shopping List) so
 *          only authenticated users can access them. Redirects guests to /login.
 * Props:
 *   - children (ReactNode): the page component rendered when the user is signed in.
 */

import { Navigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="workspace-container page-section">
        <div className="status-box" role="status">
          <p>Checking your account...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
