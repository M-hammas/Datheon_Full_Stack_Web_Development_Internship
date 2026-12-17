import "./ProductCard.css";
import { FaHeart, FaEye, FaStar, FaShoppingBag } from "react-icons/fa";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import QuickView from "../QuickView/QuickView";
import { toast } from "react-toastify";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(WishlistContext);

  const [showQuickView, setShowQuickView] = useState(false);

  if (!product) {
    return null;
  }

  const saved = isInWishlist(product.id);
  const rating = Math.min(5, Math.max(0, Number(product.rating) || 5));

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name || "Product"} added to cart!`);
  };

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
      toast.info(`${product.name || "Product"} removed from wishlist!`);
    } else {
      addToWishlist(product);
      toast.success(`${product.name || "Product"} added to wishlist!`);
    }
  };

  return (
    <>
      <article className="product-card">
        <div className="product-image-wrap">
          {product.discount && (
            <span className="product-discount">
              {product.discount}
            </span>
          )}

          <button
            type="button"
            title="Wishlist"
            aria-label="Add to wishlist"
            onClick={handleWishlist}
            className={`product-action wishlist-action ${
              saved ? "saved" : ""
            }`}
          >
            <FaHeart />
          </button>

          <button
            type="button"
            title="Quick view"
            aria-label="Quick view"
            onClick={() => setShowQuickView(true)}
            className="product-action quick-view-action"
          >
            <FaEye />
          </button>

          <Link
            to={`/product/${product.id}`}
            className="product-link"
          >
            <img
              src={product.image || product.images?.[0]}
              alt={product.name || "Product"}
              className="product-image"
              loading="lazy"
            />
          </Link>
        </div>

        <div className="product-card-content">
          {product.category && (
            <span className="product-category">
              {product.category}
            </span>
          )}

          <Link
            to={`/product/${product.id}`}
            className="product-title-link"
          >
            <h3 className="product-title">
              {product.name || "Untitled Product"}
            </h3>
          </Link>

          <div className="product-rating">
            <div className="product-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={star <= rating ? "active" : ""}
                />
              ))}
            </div>

            <span className="product-reviews">
              ({product.reviews || 0})
            </span>
          </div>

          <div className="product-price-row">
            <div className="product-prices">
              <span className="product-price">
                ${Number(product.price || 0).toFixed(2)}
              </span>

              {product.oldPrice && (
                <span className="product-old-price">
                  ${Number(product.oldPrice).toFixed(2)}
                </span>
              )}
            </div>

            <button
              type="button"
              className="add-to-cart-button"
              onClick={handleAddToCart}
            >
              <FaShoppingBag />
              <span>Add to cart</span>
            </button>
          </div>
        </div>
      </article>

      {showQuickView && (
        <QuickView
          product={product}
          onClose={() => setShowQuickView(false)}
        />
      )}
    </>
  );
}

export default ProductCard;