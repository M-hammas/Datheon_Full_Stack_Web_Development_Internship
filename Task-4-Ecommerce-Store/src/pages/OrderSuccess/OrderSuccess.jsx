import "./OrderSuccess.css";
import { Link, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  // Get the newest order
  const latestOrder =
    orders.length > 0
      ? orders[orders.length - 1]
      : null;

  const orderNumber =
    latestOrder?.id || "------";

  const today = new Date();

  const delivery = new Date();
  delivery.setDate(today.getDate() + 3);

  const handleTrackOrder = () => {
    if (!latestOrder?.id) {
      navigate("/orders");
      return;
    }

    navigate(`/track-order/${latestOrder.id}`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="order-success-page">

      <div className="success-card">

        {/* ================= SUCCESS ICON ================= */}

        <div className="success-icon">
          🎉
        </div>

        <h1>
          Order Placed Successfully!
        </h1>

        <p>
          Thank you for your purchase.
          Your order has been received and is now
          being processed. You will receive an email
          confirmation shortly.
        </p>

        {/* ================= ORDER DETAILS ================= */}

        <div className="order-details">

          <div className="detail-box">
            <span>Order Number</span>

            <strong>
              #{orderNumber}
            </strong>
          </div>

          <div className="detail-box">
            <span>Order Date</span>

            <strong>
              {today.toLocaleDateString()}
            </strong>
          </div>

          <div className="detail-box">
            <span>Estimated Delivery</span>

            <strong>
              {delivery.toLocaleDateString()}
            </strong>
          </div>

          <div className="detail-box">
            <span>Payment Status</span>

            <strong
              style={{
                color: "#16a34a",
              }}
            >
              Paid ✓
            </strong>
          </div>

          <div className="detail-box">
            <span>Shipping</span>

            <strong>
              Free Shipping
            </strong>
          </div>

          <div className="detail-box">
            <span>Order Status</span>

            <strong
              style={{
                color: "#2563eb",
              }}
            >
              {latestOrder?.status ||
                "Processing"}
            </strong>
          </div>

        </div>

        {/* ================= BUTTONS ================= */}

        <div className="success-buttons">

          <button
            className="track-btn"
            type="button"
            onClick={handleTrackOrder}
          >
            📦 Track Order
          </button>

          <Link to="/orders">
            <button
              className="orders-btn"
              type="button"
            >
              📋 View My Orders
            </button>
          </Link>

          <button
            className="print-btn"
            type="button"
            onClick={handlePrint}
          >
            🖨 Print Receipt
          </button>

          <Link to="/shop">
            <button
              className="continue-btn"
              type="button"
            >
              🛍 Continue Shopping
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;