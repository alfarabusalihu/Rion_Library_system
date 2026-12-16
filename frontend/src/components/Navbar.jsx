import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ background: "#343a40", color: "white", padding: "15px 20px", marginBottom: "0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "24px", fontWeight: "bold" }}>
          📚 Library Rental
        </Link>

        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>

          {isAuthenticated && (
            <Link to="/orders" style={{ color: "white", textDecoration: "none" }}>
              My Rentals
            </Link>
          )}

          <Link to="/cart" style={{ color: "white", textDecoration: "none", position: "relative" }}>
            🛒 Cart
            {getCartCount() > 0 && (
              <span style={{ position: "absolute", top: "-8px", right: "-10px", background: "#dc3545", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "12px", fontWeight: "bold" }}>
                {getCartCount()}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <span style={{ color: "#adb5bd" }}>Hello, {user?.name}</span>
              <button onClick={handleLogout} style={{ background: "#dc3545", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer" }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
                Login
              </Link>
              <Link to="/register" style={{ background: "#28a745", color: "white", textDecoration: "none", padding: "8px 16px", borderRadius: "4px" }}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
