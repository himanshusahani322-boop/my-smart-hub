import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate("/");
  };

  return (
  <nav className="navbar">
    <Link to="/" className="logo" onClick={closeMenu}>
      Smart Project Hub
    </Link>

    <button
      className={`menu-btn ${menuOpen ? "active" : ""}`}
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label="Toggle Menu"
    >
      {menuOpen ? "✕" : "☰"}
    </button>

    <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
      <li>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
      </li>

      <li>
        <Link
          to="/cart"
          className="nav-icon-link"
          onClick={closeMenu}
        >
          <span>Cart</span>
          <span className="nav-badge">{cartCount}</span>
        </Link>
      </li>

      <li>
        <Link
          to="/wishlist"
          className="nav-icon-link"
          onClick={closeMenu}
        >
          <span>Wishlist</span>
          <span className="nav-badge wishlist-badge">
            {wishlistCount}
          </span>
        </Link>
      </li>

      <li>
        <Link to="/orders" onClick={closeMenu}>
          Orders
        </Link>
      </li>

      <li>
        <Link to="/social" onClick={closeMenu}>
          Social
        </Link>
      </li>

      <li>
        <Link to="/profile" onClick={closeMenu}>
          About
        </Link>
      </li>

      {currentUser ? (
        <li>
          <button
            className="nav-logout"
            type="button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </li>
      ) : (
        <li>
          <Link to="/login" onClick={closeMenu}>
            Login
          </Link>
        </li>
      )}
    </ul>
  </nav>
);
}

export default Navbar;