import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Smart Project Hub
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/cart" className="nav-icon-link">
            <span>Cart</span>
            <span className="nav-badge">{cartCount}</span>
          </Link>
        </li>

        <li>
          <Link to="/wishlist" className="nav-icon-link">
            <span>Wishlist</span>
            <span className="nav-badge wishlist-badge">{wishlistCount}</span>
          </Link>
        </li>

        <li>
          <Link to="/address">Address</Link>
        </li>

        <li>
          <Link to="/orders">Orders</Link>
        </li>

        <li>
          <Link to="/checkout">Checkout</Link>
        </li>

        <li>
          <Link to="/social">Social</Link>
        </li>

        <li>
          <Link to="/profile">Profile</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
