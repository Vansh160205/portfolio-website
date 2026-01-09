import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated, clearToken } from "../lib/auth";

const Header = () => {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const handleLogout = () => {
    clearToken();
    navigate("/");
  };

  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-semibold">Portfolio</h1>

        <div className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>

          {!loggedIn && (
            <Link to="/login" className="text-blue-600">
              Admin Login
            </Link>
          )}

          {loggedIn && (
            <>
              <Link to="/enquiries">Enquiries</Link>
              <button
                onClick={handleLogout}
                className="text-red-600 ml-2"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
