import "./QuickView.css";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

function QuickView({ product, onClose }) {
  const { addToCart } = useContext(CartContext);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);

    toast.success(`${product.name} added to cart!`);

    onClose();
  };

  return (
    <div className="quickview-overlay">

      <div className="quickview-modal">

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="quickview-content">

          <div className="quickview-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="quickview-info">

            <h2>{product.name}</h2>

            <h3>${product.price}</h3>

            <p>
              Premium quality product with
              modern design. Perfect for
              everyday use.
            </p>

            <button
              className="quick-cart-btn"
              onClick={handleAddToCart}
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default QuickView;