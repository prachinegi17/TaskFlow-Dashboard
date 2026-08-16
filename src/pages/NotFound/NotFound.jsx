import { Link } from "react-router-dom";
import "./NotFound.css";

/**
 * Catch-all route (path="*") for any URL that doesn't match "/" or
 * "/tasks/:id".
 */
function NotFound() {
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <p className="not-found__text">This page doesn't exist.</p>
      <Link to="/" className="not-found__link">
        Back to dashboard
      </Link>
    </div>
  );
}

export default NotFound;
