import { Link } from "react-router";

export default function NavBar() {
  return (
    <div className="top-nav">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </div>
  );
}
