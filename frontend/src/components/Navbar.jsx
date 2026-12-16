import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setSidebarOpen(false);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <nav style={{ background: "#2c3e50", color: "white", padding: "15px 20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Logo */}
          <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "24px", fontWeight: "bold", display: "flex", alignItems: "center", gap: "8px" }}>
            📚 LibRent
          </Link>

          {/* Desktop Navigation - Hidden on mobile */}
          <div style={{ display: "flex", gap: "30px", alignItems: "center" }} className="desktop-nav">
            <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "15px", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.target.style.color = "#3498db"} onMouseOut={(e) => e.target.style.color = "white"}>
              Browse Books
            </Link>

            {isAuthenticated && (
              <Link to="/orders" style={{ color: "white", textDecoration: "none", fontSize: "15px", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.target.style.color = "#3498db"} onMouseOut={(e) => e.target.style.color = "white"}>
                My Rentals
              </Link>
            )}

            <Link to="/cart" style={{ color: "white", textDecoration: "none", position: "relative", display: "flex", alignItems: "center", gap: "6px", fontSize: "15px", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.target.style.color = "#3498db"} onMouseOut={(e) => e.target.style.color = "white"}>
              🛒 Cart
              {getCartCount() > 0 && (
                <span 
                  className="scale-in"
                  style={{ 
                    position: "absolute", 
                    top: "-8px", 
                    right: "-12px", 
                    background: "#e74c3c", 
                    color: "white", 
                    borderRadius: "50%", 
                    padding: "2px 7px", 
                    fontSize: "11px", 
                    fontWeight: "bold", 
                    minWidth: "20px", 
                    textAlign: "center",
                    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    animation: "bounce 0.5s ease-out"
                  }}
                >
                  {getCartCount()}
                </span>
              )}
            </Link>
          </div>

          {/* Desktop Right Side - User Actions */}
          <div style={{ display: "flex", gap: "0", alignItems: "center" }} className="desktop-nav">
            {isAuthenticated ? (
              <div style={{ display: "flex", gap: "0", border: "2px solid rgba(255,255,255,0.2)", borderRadius: "8px", overflow: "hidden" }}>
                <div 
                  style={{ 
                    width: "40px", 
                    height: "40px", 
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    color: "white", 
                    fontWeight: "bold", 
                    fontSize: "16px",
                    cursor: "pointer",
                    transition: "transform 0.2s, opacity 0.2s",
                    borderRight: "1px solid rgba(255,255,255,0.2)"
                  }}
                  title={user?.name}
                  onMouseOver={(e) => e.currentTarget.style.opacity = "0.8"}
                  onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <button 
                  onClick={handleLogout} 
                  style={{ 
                    width: "40px",
                    height: "40px",
                    background: "white", 
                    color: "#e74c3c", 
                    border: "none", 
                    cursor: "pointer", 
                    fontSize: "18px", 
                    fontWeight: "600", 
                    transition: "background 0.2s, color 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0
                  }} 
                  onMouseOver={(e) => { e.target.style.background = "#e74c3c"; e.target.style.color = "white"; }} 
                  onMouseOut={(e) => { e.target.style.background = "white"; e.target.style.color = "#e74c3c"; }}
                  title="Logout"
                >
                  🚪
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" style={{ color: "white", textDecoration: "none", padding: "8px 20px", height: "40px", display: "flex", alignItems: "center", borderRadius: "8px", fontSize: "14px", fontWeight: "600", border: "2px solid white", transition: "all 0.3s" }} onMouseOver={(e) => { e.target.style.background = "white"; e.target.style.color = "#2c3e50"; }} onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.color = "white"; }}>
                  Login
                </Link>
                <Link to="/register" style={{ background: "#27ae60", color: "white", textDecoration: "none", padding: "8px 20px", height: "40px", display: "flex", alignItems: "center", borderRadius: "8px", fontSize: "14px", fontWeight: "600", transition: "background 0.3s, transform 0.2s" }} onMouseOver={(e) => { e.target.style.background = "#229954"; e.target.style.transform = "translateY(-2px)"; }} onMouseOut={(e) => { e.target.style.background = "#27ae60"; e.target.style.transform = "translateY(0)"; }}>
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setSidebarOpen(true)} className="mobile-menu-btn" style={{ background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer", display: "none", padding: "5px" }}>
            ☰
          </button>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div onClick={closeSidebar} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", zIndex: 999, backdropFilter: "blur(4px)" }} />
      )}

      {/* Sidebar */}
      <div style={{ position: "fixed", top: 0, right: sidebarOpen ? 0 : "-300px", width: "280px", height: "100vh", background: "#2c3e50", zIndex: 1000, transition: "right 0.3s ease-in-out", boxShadow: "-4px 0 20px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column" }}>
        {/* Sidebar Header */}
        <div style={{ padding: "20px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ color: "white", fontSize: "20px", margin: 0 }}>Menu</h2>
          <button onClick={closeSidebar} style={{ background: "none", border: "none", color: "white", fontSize: "28px", cursor: "pointer", padding: "0", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            ×
          </button>
        </div>

        {/* User Profile Section */}
        {isAuthenticated && (
          <div style={{ padding: "20px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "20px" }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ color: "white", fontWeight: "600", fontSize: "16px" }}>{user?.name}</div>
              <div style={{ color: "#95a5a6", fontSize: "13px" }}>{user?.email}</div>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <div style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
          <Link to="/" onClick={closeSidebar} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", color: "white", textDecoration: "none", fontSize: "16px", transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
            📚 Browse Books
          </Link>

          {isAuthenticated && (
            <Link to="/orders" onClick={closeSidebar} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", color: "white", textDecoration: "none", fontSize: "16px", transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
              📋 My Rentals
            </Link>
          )}

          <Link to="/cart" onClick={closeSidebar} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", color: "white", textDecoration: "none", fontSize: "16px", position: "relative", transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
            <span style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
              🛒 Cart
              {getCartCount() > 0 && (
                <span 
                  className="scale-in"
                  style={{ 
                    marginLeft: "auto", 
                    background: "#e74c3c", 
                    color: "white", 
                    borderRadius: "12px", 
                    padding: "4px 10px", 
                    fontSize: "12px", 
                    fontWeight: "bold",
                    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"
                  }}
                >
                  {getCartCount()}
                </span>
              )}
            </span>
          </Link>
        </div>

        {/* Auth Actions */}
        <div style={{ padding: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          {isAuthenticated ? (
            <button onClick={handleLogout} style={{ width: "100%", background: "#e74c3c", color: "white", border: "none", padding: "12px", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              🚪 Logout
            </button>
          ) : (
            <>
              <Link to="/login" onClick={closeSidebar} style={{ display: "block", textAlign: "center", color: "white", textDecoration: "none", padding: "12px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", border: "2px solid white", marginBottom: "10px" }}>
                Login
              </Link>
              <Link to="/register" onClick={closeSidebar} style={{ display: "block", textAlign: "center", background: "#27ae60", color: "white", textDecoration: "none", padding: "12px", borderRadius: "8px", fontSize: "16px", fontWeight: "600" }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
