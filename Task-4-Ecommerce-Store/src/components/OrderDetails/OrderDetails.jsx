
import "./OrderDetails.css";

import {
  FaTimes,
  FaTruck,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaMapMarkerAlt,
} from "react-icons/fa";

function OrderDetails({ order, onClose }) {

  if (!order) return null;

  return (

    <div
      className="order-modal-overlay"
      onClick={onClose}
    >

      <div
        className="order-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-modal"
          onClick={onClose}
          type="button"
        >
          <FaTimes />
        </button>

        <h2>Order Details</h2>

        <div className="order-info">

          <div className="info-box">
            <FaCalendarAlt />
            <span>Order Date</span>
            <strong>{order.date}</strong>
          </div>

          <div className="info-box">
            <FaTruck />
            <span>Status</span>
            <strong>{order.status}</strong>
          </div>

          <div className="info-box">
            <FaMoneyBillWave />
            <span>Total</span>
            <strong>${order.total.toFixed(2)}</strong>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <span>Shipping</span>
            <strong>Free Shipping</strong>
          </div>

        </div>

        <h3 className="products-title">
          Products
        </h3>

        <div className="order-products">

          {order.products.map((product) => (

            <div
              className="order-product-card"
              key={product.id}
            >

              <img
                src={product.image}
                alt={product.name}
                className="order-product-image"
              />

              <div className="product-info">

                <h4>{product.name}</h4>

                <p>
                  Quantity:
                  <strong> {product.quantity}</strong>
                </p>

                <p>
                  Price:
                  <strong> ${product.price.toFixed(2)}</strong>
                </p>

                <h3>
                  Total:
                  {" "}
                  $
                  {(product.price * product.quantity).toFixed(2)}
                </h3>

              </div>

            </div>

          ))}

        </div>

        <div className="order-footer">

          <button
            className="buy-again-btn"
            type="button"
          >
            Buy Again
          </button>

          <button
            className="invoice-btn"
            type="button"
          >
            Download Invoice
          </button>

        </div>

      </div>

    </div>

  );

}

export default OrderDetails;