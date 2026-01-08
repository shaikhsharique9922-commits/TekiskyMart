import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/">TekiskyMart</Link>

      <div>
        {user ? (
          <>
            {/* Only admins see this */}
            {user?.role === "admin" && <Link to="/admin">Admin</Link>}

            <Link to="/cart">Cart</Link>
            <Link to="/profile">Profile</Link>

            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
