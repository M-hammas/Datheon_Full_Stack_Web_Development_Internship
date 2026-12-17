import "./Product.css";
import { Link, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  FaStar,
  FaTruck,
  FaUndo,
} from "react-icons/fa";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { RecentlyViewedContext } from "../../context/RecentlyViewedContext";

import useProducts from "../../hooks/useProducts";

function Product() {

  const { id } = useParams();

  const { products, loading } = useProducts();

  const { addToCart } = useContext(CartContext);

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(WishlistContext);

  const {
    recentlyViewed,
    addRecentlyViewed,
  } = useContext(RecentlyViewedContext);

  const [quantity, setQuantity] = useState(1);

  const [selectedImage, setSelectedImage] = useState("");

  const [showImage, setShowImage] = useState(false);

  const [showGallery, setShowGallery] = useState(false);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {

    if (product) {

      setSelectedImage(product.image);

      addRecentlyViewed(product);

    }

  }, [product, addRecentlyViewed]);

  if (loading) {

    return null;

  }

  if (!product) {

    return (
      <h1 style={{ padding: "60px" }}>
        Product Not Found
      </h1>
    );

  }

  const galleryImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

  const handleAddToCart = () => {

    for (let i = 0; i < quantity; i++) {

      addToCart(product);

    }

    toast.success(`${product.name} added to cart!`);

  };

  const handleWishlist = () => {

    if (isInWishlist(product.id)) {

      removeFromWishlist(product.id);

      toast.info("Removed From Wishlist");

    } else {

      addToWishlist(product);

      toast.success("Added To Wishlist");

    }

  };

  return (

    <div className="product-page">

      <div className="product-container">

        {/* ================= LEFT SIDE ================= */}

        <div className="product-left">

          <div className="product-image">

            <img
              src={selectedImage}
              alt={product.name}
              onClick={() => setShowImage(true)}
              style={{ cursor: "zoom-in" }}
            />

          </div>

          <button
            className="gallery-btn"
            onClick={() =>
              setShowGallery(!showGallery)
            }
          >
            📷 {showGallery ? "Hide Gallery" : "View Gallery"}
          </button>

          {showGallery && (

            <div className="gallery-row">

              {galleryImages.map((image, index) => (

                <img
                  key={index}
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className={
                    selectedImage === image
                      ? "gallery-thumb active"
                      : "gallery-thumb"
                  }
                  onClick={() =>
                    setSelectedImage(image)
                  }
                />

              ))}

            </div>

          )}          {/* ================= CUSTOMER REVIEWS ================= */}

          <div className="review-section">

            <h2>Customer Reviews</h2>

            <div className="review-box">

              <h4>⭐⭐⭐⭐⭐ Ali</h4>

              <p>
                Excellent quality.
                Highly recommended.
                Fast delivery and premium packaging.
              </p>

            </div>

            <div className="review-box">

              <h4>⭐⭐⭐⭐⭐ Ahmed</h4>

              <p>
                Amazing product.
                Definitely worth buying.
              </p>

            </div>

            <div className="review-box">

              <h4>⭐⭐⭐⭐ Fatima</h4>

              <p>
                Good quality and reasonable price.
                Will order again.
              </p>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="product-info">

          <span className="category-badge">

            {product.category}

          </span>

          <h1>{product.name}</h1>

          <div className="rating">

            {[...Array(Math.round(product.rating.rate || product.rating))].map(

              (_, index) => (

                <FaStar key={index} />

              )

            )}

            <span>

              ({product.rating.count || product.reviews} Reviews)

            </span>

          </div>

          <h2>${product.price}</h2>

          <p>

            {product.description}

          </p>

          <div className="stock">

            🟢 In Stock

          </div>

          {/* Quantity */}

          <div className="quantity-box">

            <button
              onClick={() => {
                if (quantity > 1) {
                  setQuantity(quantity - 1);
                }
              }}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>

          </div>

          {/* Buttons */}

          <button
            className="buy-btn"
            onClick={handleAddToCart}
          >
            🛒 Add To Cart
          </button>

          <button
            className="wishlist-btn"
            onClick={handleWishlist}
          >
            {isInWishlist(product.id)
              ? "❤️ Remove From Wishlist"
              : "🤍 Add To Wishlist"}
          </button>

          {/* Shipping */}

          <div className="shipping">

            <p>

              <FaTruck />

              Free Shipping Worldwide

            </p>

            <p>

              <FaUndo />

              30-Day Easy Returns

            </p>

          </div>

        </div>

      </div>
            {/* ================= IMAGE POPUP ================= */}

      {showImage && (

        <div
          className="image-popup"
          onClick={() => setShowImage(false)}
        >

          <img
            src={selectedImage}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="close-popup"
            onClick={() => setShowImage(false)}
          >
            ✕
          </button>

        </div>

      )}

      {/* ================= RELATED PRODUCTS ================= */}

      {relatedProducts.length > 0 && (

        <section>

          <h2 className="section-title">
            Related Products
          </h2>

          <div className="product-grid">

            {relatedProducts.map((item) => (

              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="product-link"
              >

                <div className="product-card">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <h4>{item.name}</h4>

                  <h3>${item.price}</h3>

                </div>

              </Link>

            ))}

          </div>

        </section>

      )}

      {/* ================= RECENTLY VIEWED ================= */}

      {recentlyViewed
        .filter((item) => item.id !== product.id)
        .length > 0 && (

        <section>

          <h2 className="section-title">
            Recently Viewed
          </h2>

          <div className="product-grid">

            {recentlyViewed
              .filter((item) => item.id !== product.id)
              .slice(0, 4)
              .map((item) => (

                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="product-link"
                >

                  <div className="product-card">

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <h4>{item.name}</h4>

                    <h3>${item.price}</h3>

                  </div>

                </Link>

              ))}

          </div>

        </section>

      )}

    </div>

  );

}

export default Product;