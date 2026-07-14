import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../../utils/auth";

function Navbar() {
  const navigate = useNavigate();

  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/dashboard">
          AI SOC Copilot
        </Link>

        <div className="d-flex align-items-center">

          <span className="text-white me-3">
            Welcome, <strong>{user?.name}</strong>
          </span>

          <button
            className="btn btn-outline-light"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;