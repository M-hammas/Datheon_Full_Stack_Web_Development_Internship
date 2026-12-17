import "./Orders.css";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaBoxOpen,
  FaTruck,
  FaEye,
  FaShoppingBag,
} from "react-icons/fa";

import OrderDetails from "../../components/OrderDetails/OrderDetails";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);
  }, []);

  const handleTrackOrder = (orderId) => {
    navigate(`/track-order/${orderId}`);
  };

  return (
    <div className="orders-page">

      {/* ================= HEADER ================= */}

      <div className="orders-header">
        <h1>
          <FaBoxOpen /> My Orders
        </h1>

        <p>
          View your purchase history and track your orders.
        </p>
      </div>

      {/* ================= ORDERS ================= */}

      {orders.length === 0 ? (

        <div className="empty-orders">

          <FaShoppingBag className="empty-icon" />

          <h2>No Orders Yet</h2>

          <p>
            You haven't placed any orders yet.
          </p>

          <Link
            to="/shop"
            className="shop-now-btn"
          >
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="orders-list">

          {orders.map((order) => (

            <div
              className="order-card"
              key={order.id}
            >

              {/* ================= ORDER HEADER ================= */}

              <div className="order-top">

                <div>

                  <h3>
                    Order #{order.id}
                  </h3>

                  <p>
                    {order.date}
                  </p>

                </div>

                <span className="order-status">
                  {order.status || "Processing"}
                </span>

              </div>

              {/* ================= PRODUCTS ================= */}

              {order.products &&
                order.products.map((product) => (

                  <div
                    className="order-body"
                    key={product.id}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div className="order-details">

                      <h4>
                        {product.name}
                      </h4>

                      <p>
                        Quantity: {product.quantity}
                      </p>

                      <h3>
                        $
                        {(
                          product.price *
                          product.quantity
                        ).toFixed(2)}
                      </h3>

                    </div>

                  </div>

                ))}

              {/* ================= TOTAL ================= */}

              <div className="summary-row total">

                <span>
                  Order Total
                </span>

                <span>
                  $
                  {Number(order.total || 0).toFixed(2)}
                </span>

              </div>

              {/* ================= ACTIONS ================= */}

              <div className="order-actions">

                <button
                  className="view-btn"
                  type="button"
                  onClick={() =>
                    setSelectedOrder(order)
                  }
                >
                  <FaEye />
                  View Details
                </button>

                <button
                  className="track-btn"
                  type="button"
                  onClick={() =>
                    handleTrackOrder(order.id)
                  }
                >
                  <FaTruck />
                  Track Order
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* ================= ORDER DETAILS ================= */}

      {selectedOrder && (

        <OrderDetails
          order={selectedOrder}
          onClose={() =>
            setSelectedOrder(null)
          }
        />

      )}

    </div>
  );
}

export default Orders;