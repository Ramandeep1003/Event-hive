import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { subscribeToPush } from "../push/push";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="nav">
      <Link to="/" className="brand">
        Event<span className="dot">Hive</span>
      </Link>

      {/* Only organisers see Create Event (UI gating by role) */}
      {user?.role === "organiser" && <Link to="/create">Create Event</Link>}

      <div className="nav-right">
        {user ? (
          <>
            <button className="btn ghost" onClick={subscribeToPush}>🔔 Notifications</button>
            <span className="role">{user.role}</span>
            <button className="btn ghost" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
