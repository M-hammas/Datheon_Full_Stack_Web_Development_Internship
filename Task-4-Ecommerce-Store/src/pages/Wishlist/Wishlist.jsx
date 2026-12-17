import { useContext } from "react";
import { WishlistContext } from "../../context/WishlistContext";
import { CartContext } from "../../context/CartContext";
import { ThemeContext } from "../../context/ThemeContext";
import Navbar from "../../components/Navbar/Navbar";

function Wishlist() {
  const { wishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const { addToCart } = useContext(CartContext);

  const { darkMode } = useContext(ThemeContext);

  const isDark = darkMode;

  /* =========================
     PAGE
  ========================= */

  const pageStyle = {
    minHeight: "calc(100vh - 120px)",
    padding: "50px 20px 80px",
    background: isDark
      ? "linear-gradient(135deg, #020617 0%, #0f172a 55%, #111827 100%)"
      : "linear-gradient(135deg, #f8fafc 0%, #eef4ff 100%)",
    color: isDark ? "#f8fafc" : "#0f172a",
    transition: "background .35s ease, color .35s ease",
  };

  const containerStyle = {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  /* =========================
     EMPTY WISHLIST
  ========================= */

  if (wishlist.length === 0) {
    return (
      <>
        <Navbar />

        <main style={pageStyle}>
          <div
            style={{
              minHeight: "60vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: "42px",
                background: isDark
                  ? "rgba(37,99,235,.15)"
                  : "#eaf2ff",
                boxShadow: isDark
                  ? "0 15px 40px rgba(0,0,0,.3)"
                  : "0 12px 30px rgba(37,99,235,.12)",
                marginBottom: "20px",
                animation:
                  "wishlistFloat 2.5s ease-in-out infinite",
              }}
            >
              ❤️
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "32px",
                fontWeight: "900",
                color: isDark ? "#f8fafc" : "#0f172a",
              }}
            >
              Your Wishlist is Empty
            </h1>

            <p
              style={{
                marginTop: "10px",
                color: isDark ? "#94a3b8" : "#64748b",
                fontSize: "14px",
              }}
            >
              Add products to your wishlist and find them
              here later.
            </p>
          </div>

          <style>
            {`
              @keyframes wishlistFloat {
                0%, 100% {
                  transform: translateY(0);
                }

                50% {
                  transform: translateY(-8px);
                }
              }
            `}
          </style>
        </main>
      </>
    );
  }

  /* =========================
     MAIN WISHLIST
  ========================= */

  return (
    <>
      <Navbar />

      <main style={pageStyle}>
        <div style={containerStyle}>

          {/* HEADER */}

          <div style={{ marginBottom: "30px" }}>
            <span
              style={{
                display: "inline-block",
                color: "#2563eb",
                fontSize: "11px",
                fontWeight: "900",
                letterSpacing: ".14em",
                marginBottom: "7px",
              }}
            >
              SAVED FOR LATER
            </span>

            <h1
              style={{
                margin: 0,
                fontSize: "34px",
                fontWeight: "900",
                letterSpacing: "-.03em",
                color: isDark ? "#ffffff" : "#0f172a",
              }}
            >
              ❤️ My Wishlist
            </h1>

            <p
              style={{
                marginTop: "8px",
                color: isDark ? "#94a3b8" : "#64748b",
                fontSize: "13px",
              }}
            >
              {wishlist.length}{" "}
              {wishlist.length === 1
                ? "product"
                : "products"}{" "}
              saved in your wishlist
            </p>
          </div>

          {/* PRODUCTS */}

          <div>
            {wishlist.map((product) => (
              <div
                key={product.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "22px",
                  background: isDark
                    ? "rgba(15,23,42,.96)"
                    : "#ffffff",
                  border: isDark
                    ? "1px solid #26354d"
                    : "1px solid #e5eaf1",
                  padding: "20px",
                  marginTop: "18px",
                  borderRadius: "18px",
                  boxShadow: isDark
                    ? "0 12px 35px rgba(0,0,0,.32)"
                    : "0 8px 25px rgba(15,23,42,.07)",
                  transition:
                    "transform .28s ease, box-shadow .28s ease, border-color .28s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-5px)";

                  e.currentTarget.style.boxShadow =
                    isDark
                      ? "0 20px 45px rgba(0,0,0,.48)"
                      : "0 18px 40px rgba(15,23,42,.12)";

                  e.currentTarget.style.borderColor =
                    isDark
                      ? "#3b82f6"
                      : "#c7d8ff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";

                  e.currentTarget.style.boxShadow =
                    isDark
                      ? "0 12px 35px rgba(0,0,0,.32)"
                      : "0 8px 25px rgba(15,23,42,.07)";

                  e.currentTarget.style.borderColor =
                    isDark
                      ? "#26354d"
                      : "#e5eaf1";
                }}
              >

                {/* PRODUCT IMAGE */}

                <div
                  style={{
                    width: "115px",
                    height: "115px",
                    flexShrink: 0,
                    borderRadius: "15px",
                    padding: "10px",
                    display: "grid",
                    placeItems: "center",
                    background: isDark
                      ? "#020617"
                      : "#f8fafc",
                    border: isDark
                      ? "1px solid #26354d"
                      : "1px solid #edf1f6",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                {/* PRODUCT INFORMATION */}

                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 10px",
                      color: isDark
                        ? "#f8fafc"
                        : "#0f172a",
                      fontSize: "16px",
                      fontWeight: "800",
                      lineHeight: "1.45",
                    }}
                  >
                    {product.name}
                  </h3>

                  <h2
                    style={{
                      margin: 0,
                      color: isDark
                        ? "#60a5fa"
                        : "#2563eb",
                      fontSize: "22px",
                      fontWeight: "900",
                    }}
                  >
                    ${Number(product.price).toFixed(2)}
                  </h2>
                </div>

                {/* ADD TO CART */}

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  style={{
                    padding: "12px 19px",
                    border: "none",
                    borderRadius: "11px",
                    background:
                      "linear-gradient(135deg,#2563eb,#4f46e5)",
                    color: "#ffffff",
                    fontSize: "12px",
                    fontWeight: "800",
                    cursor: "pointer",
                    boxShadow:
                      "0 7px 18px rgba(37,99,235,.25)",
                    transition:
                      "transform .2s ease, box-shadow .2s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";

                    e.currentTarget.style.boxShadow =
                      "0 12px 25px rgba(37,99,235,.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";

                    e.currentTarget.style.boxShadow =
                      "0 7px 18px rgba(37,99,235,.25)";
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform =
                      "scale(.95)";
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                >
                  🛒 Add To Cart
                </button>

                {/* REMOVE */}

                <button
                  type="button"
                  onClick={() =>
                    removeFromWishlist(product.id)
                  }
                  style={{
                    padding: "12px 19px",
                    border: "none",
                    borderRadius: "11px",
                    background: isDark
                      ? "#991b1b"
                      : "#ef4444",
                    color: "#ffffff",
                    fontSize: "12px",
                    fontWeight: "800",
                    cursor: "pointer",
                    transition:
                      "transform .2s ease, background .2s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";

                    e.currentTarget.style.background =
                      "#dc2626";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";

                    e.currentTarget.style.background =
                      isDark
                        ? "#991b1b"
                        : "#ef4444";
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform =
                      "scale(.95)";
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                >
                  🗑 Remove
                </button>

              </div>
            ))}
          </div>
        </div>

        {/* MOBILE RESPONSIVE */}

        <style>
          {`
            @media (max-width: 700px) {
              .wishlist-page-card {
                flex-direction: column;
              }
            }

            @media (max-width: 700px) {
              main > div > div > div {
                flex-wrap: wrap;
              }
            }
          `}
        </style>
      </main>
    </>
  );
}

export default Wishlist;