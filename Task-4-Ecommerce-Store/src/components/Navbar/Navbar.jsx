import "./Navbar.css";

import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaMoon,
  FaSearch,
  FaSignOutAlt,
  FaBoxOpen,
  FaUserCircle,
  FaChevronDown,
  FaCog,
  FaQuestionCircle,
  FaMapMarkerAlt,
  FaBell,
  FaBars,
  FaTimes,
  FaChevronRight,
} from "react-icons/fa";

import { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { ThemeContext } from "../../context/ThemeContext";
import { AuthContext } from "../../context/AuthContext";

function Navbar({
  search,
  setSearch,
  category,
  setCategory,
}) {
  const navigate = useNavigate();

  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { currentUser, logout } = useContext(AuthContext);

  const [showMenu, setShowMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const close = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", close);

    return () => {
      document.removeEventListener("mousedown", close);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();

      toast.success("Logged out successfully");

      setShowMenu(false);

      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const count = (value) => {
    return value > 99 ? "99+" : value;
  };

  /*
   * Category navigation:
   * Stay on Home, change the category,
   * then smoothly scroll to the products.
   */
  const handleCategoryClick = (selectedCategory) => {
    setCategory(selectedCategory);
    setMobileOpen(false);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const handleHomeClick = () => {
    setCategory("All");
    setMobileOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleShopClick = () => {
    setCategory("All");
    setMobileOpen(false);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  return (
    <>
      <div className="announcement-bar">
        <span>Free shipping on orders over $50</span>

        <span className="announcement-desktop">
          • Secure checkout • Easy returns
        </span>
      </div>

      <header className="navbar-shell">
        <div className="navbar-main">

          {/* MOBILE MENU */}
          <button
            className="mobile-menu-trigger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* BRAND */}
          <Link
            to="/"
            className="brand"
            aria-label="UltraCommerce home"
            onClick={() => {
              setCategory("All");
              setMobileOpen(false);
            }}
          >
            <span className="brand-mark">U</span>

            <span className="brand-name">
              Ultra<span>Commerce</span>
            </span>
          </Link>

          {/* LOCATION */}
          <div className="location-pill">
            <FaMapMarkerAlt />

            <div>
              <small>Deliver to</small>
              <strong>Pakistan</strong>
            </div>
          </div>

          {/* SEARCH */}
          <div className="search-box">
            <FaSearch className="search-icon" />

            <input
              aria-label="Search products"
              type="text"
              placeholder="Search for products, brands and more..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="search-submit"
              aria-label="Search"
              type="button"
            >
              <FaSearch />
            </button>
          </div>

          {/* NAV ACTIONS */}
          <div className="nav-actions">

            {/* WISHLIST */}
            <Link
              to="/wishlist"
              className="icon-action"
              aria-label="Wishlist"
            >
              <span>
                <FaHeart />

                {wishlist.length > 0 && (
                  <b>{count(wishlist.length)}</b>
                )}
              </span>

              <small>Wishlist</small>
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              className="icon-action"
              aria-label="Cart"
            >
              <span>
                <FaShoppingCart />

                {cart.length > 0 && (
                  <b>{count(cart.length)}</b>
                )}
              </span>

              <small>Cart</small>
            </Link>

            {/* ACCOUNT */}
            {!currentUser ? (
              <Link
                to="/login"
                className="account-action"
              >
                <span>
                  <FaUser />
                </span>

                <div>
                  <small>Welcome</small>
                  <strong>Sign in</strong>
                </div>
              </Link>
            ) : (
              <div
                className="user-menu"
                ref={menuRef}
              >
                <button
                  className="account-action"
                  onClick={() =>
                    setShowMenu((v) => !v)
                  }
                  type="button"
                >
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt="Profile"
                    />
                  ) : (
                    <FaUserCircle />
                  )}

                  <div>
                    <small>Account</small>

                    <strong>
                      {currentUser.displayName ||
                        "My Account"}
                    </strong>
                  </div>

                  <FaChevronDown className="dropdown-icon" />
                </button>

                {showMenu && (
                  <div className="profile-dropdown">

                    <div className="profile-header">
                      {currentUser.photoURL ? (
                        <img
                          src={currentUser.photoURL}
                          alt="Profile"
                        />
                      ) : (
                        <FaUserCircle />
                      )}

                      <div>
                        <h4>
                          {currentUser.displayName ||
                            "User"}
                        </h4>

                        <p>
                          {currentUser.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/profile"
                      className="dropdown-item"
                    >
                      <FaUser />
                      My Profile
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/orders"
                      className="dropdown-item"
                    >
                      <FaBoxOpen />
                      My Orders
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/wishlist"
                      className="dropdown-item"
                    >
                      <FaHeart />
                      Wishlist
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/address"
                      className="dropdown-item"
                    >
                      <FaMapMarkerAlt />
                      Address Book
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/notifications"
                      className="dropdown-item"
                    >
                      <FaBell />
                      Notifications
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/settings"
                      className="dropdown-item"
                    >
                      <FaCog />
                      Account Settings
                      <FaChevronRight />
                    </Link>

                    <Link
                      to="/help"
                      className="dropdown-item"
                    >
                      <FaQuestionCircle />
                      Help Center
                      <FaChevronRight />
                    </Link>

                    <button
                      className="dropdown-item logout-btn"
                      onClick={handleLogout}
                      type="button"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>

                  </div>
                )}
              </div>
            )}

            {/* THEME */}
            <button
              className="theme-button"
              onClick={toggleTheme}
              title={
                darkMode
                  ? "Light mode"
                  : "Dark mode"
              }
              type="button"
            >
              <FaMoon />
            </button>

          </div>
        </div>

        {/* DESKTOP / MOBILE NAV */}
        <nav
          className={`desktop-nav ${
            mobileOpen ? "mobile-open" : ""
          }`}
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className="nav-link-button"
          >
            Home
          </button>

          <button
            type="button"
            onClick={handleShopClick}
            className="nav-link-button"
          >
            Shop
          </button>

          <button
            type="button"
            onClick={() =>
              handleCategoryClick("electronics")
            }
            className="nav-link-button"
          >
            Electronics
          </button>

          <button
            type="button"
            onClick={() =>
              handleCategoryClick("men's clothing")
            }
            className="nav-link-button"
          >
            Men's Fashion
          </button>

          <button
            type="button"
            onClick={() =>
              handleCategoryClick("women's clothing")
            }
            className="nav-link-button"
          >
            Women's Fashion
          </button>

          <button
            type="button"
            onClick={() =>
              handleCategoryClick("jewelery")
            }
            className="nav-link-button"
          >
            Jewelry
          </button>

          <Link
            to="/help"
            onClick={() => setMobileOpen(false)}
          >
            Help Center
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Navbar;