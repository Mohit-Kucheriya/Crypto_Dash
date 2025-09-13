import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1 className="not-found-title">404</h1>
      <p className="not-found-message">
        Oops! Page you are looking for does not exist.
      </p>
      <Link to="/" className="not-found-link">
        ← Go back Home
      </Link>
    </div>
  );
}
