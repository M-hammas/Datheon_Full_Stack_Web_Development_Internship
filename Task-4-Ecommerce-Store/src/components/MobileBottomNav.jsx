import { NavLink } from "react-router-dom";
import { FaHome, FaStore, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import "./MobileBottomNav.css";

function MobileBottomNav() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const itemClass = ({ isActive }) => `mobile-bottom-item${isActive ? " active" : ""}`;

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      <NavLink to="/" end className={itemClass}>
        <FaHome />
        <span>Home</span>
      </NavLink>
      <NavLink to="/shop" className={itemClass}>
        <FaStore />
        <span>Shop</span>
      </NavLink>
      <NavLink to="/wishlist" className={itemClass}>
        <span className="mobile-bottom-icon-wrap">
          <FaHeart />
          {wishlist.length > 0 && <b>{wishlist.length}</b>}
        </span>
        <span>Saved</span>
      </NavLink>
      <NavLink to="/cart" className={itemClass}>
        <span className="mobile-bottom-icon-wrap">
          <FaShoppingBag />
          {cart.length > 0 && <b>{cart.length}</b>}
        </span>
        <span>Cart</span>
      </NavLink>
      <NavLink to="/profile" className={itemClass}>
        <FaUser />
        <span>Account</span>
      </NavLink>
    </nav>
  );
}

export default MobileBottomNav;
