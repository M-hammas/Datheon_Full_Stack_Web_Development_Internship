import "./OrderTracking.css";

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function OrderTracking() {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);

  const steps = [
    {
      title: "Order Placed",
      icon: "🛒",
      description:
        "Your order has been placed successfully.",
    },
    {
      title: "Order Packing",
      icon: "📦",
      description:
        "Your order is being packed.",
    },
    {
      title: "Order Processing",
      icon: "⚙️",
      description:
        "Your order is currently being processed.",
    },
    {
      title: "Near Facility",
      icon: "🏭",
      description:
        "Your package is near the delivery facility.",
    },
    {
      title: "Out for Delivery",
      icon: "🚚",
      description:
        "Your package is on the way to you.",
    },
    {
      title: "Arriving Today",
      icon: "📍",
      description:
        "Your package is expected to arrive today.",
    },
    {
      title: "Order Delivered",
      icon: "🎉",
      description:
        "Your order has been delivered successfully.",
    },
  ];

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const foundOrder = savedOrders.find(
      (item) =>
        String(item.id) === String(orderId)
    );

    setOrder(foundOrder || null);
  }, [orderId]);

  /* ================================
     LOADING
  ================================= */

  if (order === null) {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const orderExists = savedOrders.some(
      (item) =>
        String(item.id) === String(orderId)
    );

    if (!orderExists) {
      return (
        <div className="tracking-page">
          <div className="tracking-card">

            <h1>Order Not Found</h1>

            <p className="tracking-description">
              We could not find this order.
            </p>

            <Link
              to="/orders"
              className="back-orders-link"
            >
              <button
                className="back-orders-btn"
                type="button"
              >
                ← Back to My Orders
              </button>
            </Link>

          </div>
        </div>
      );
    }

    return (
      <div className="tracking-page">
        <div className="tracking-card">

          <h1>Loading Order...</h1>

          <p className="tracking-description">
            Please wait while we load your order.
          </p>

        </div>
      </div>
    );
  }

  /* ================================
     NORMALIZE ORDER STATUS
  ================================= */

  const status = String(
    order.status || "Processing"
  ).toLowerCase();

  /* ================================
     FIND CURRENT STEP
  ================================= */

  let currentStep = 2;

  if (
    status.includes("placed") ||
    status.includes("pending")
  ) {
    currentStep = 0;
  } else if (
    status.includes("packing")
  ) {
    currentStep = 1;
  } else if (
    status.includes("processing")
  ) {
    currentStep = 2;
  } else if (
    status.includes("facility") ||
    status.includes("near")
  ) {
    currentStep = 3;
  } else if (
    status.includes("shipped") ||
    status.includes("out for delivery")
  ) {
    currentStep = 4;
  } else if (
    status.includes("arriving")
  ) {
    currentStep = 5;
  } else if (
    status.includes("delivered")
  ) {
    currentStep = 6;
  }

  /* ================================
     STATUS MESSAGE
  ================================= */

  const currentStatus =
    steps[currentStep]?.title ||
    "Order Processing";

  return (
    <div className="tracking-page">

      <div className="tracking-card">

        {/* ================================
            HEADER
        ================================= */}

        <h1>
          Track Your Order
        </h1>

        <p className="tracking-description">
          Order #{order.id}
        </p>

        <div className="tracking-order-status">
          <strong>
            Current Status:
          </strong>{" "}
          {currentStatus}
        </div>

        {/* ================================
            TIMELINE
        ================================= */}

        <div className="tracking-timeline">

          {steps.map((step, index) => {

            const isCompleted =
              index < currentStep;

            const isActive =
              index === currentStep;

            const isFinished =
              index <= currentStep;

            return (
              <div
                className={`tracking-step ${
                  isCompleted
                    ? "completed"
                    : ""
                } ${
                  isActive
                    ? "active"
                    : ""
                }`}
                key={index}
              >

                {/* ==========================
                    CIRCLE
                =========================== */}

                <div
                  className={`circle ${
                    isFinished
                      ? "active"
                      : ""
                  }`}
                >

                  <span className="step-icon">
                    {step.icon}
                  </span>

                </div>

                {/* ==========================
                    CONNECTING LINE
                =========================== */}

                {index <
                  steps.length - 1 && (
                  <div
                    className={`tracking-line ${
                      index < currentStep
                        ? "completed"
                        : ""
                    }`}
                  ></div>
                )}

                {/* ==========================
                    CONTENT
                =========================== */}

                <div className="step-content">

                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {isCompleted
                      ? "Completed"
                      : isActive
                      ? "In Progress"
                      : "Pending"}
                  </p>

                  <span>
                    {step.description}
                  </span>

                </div>

              </div>
            );
          })}

        </div>

        {/* ================================
            ORDER INFORMATION
        ================================= */}

        <div className="tracking-order-info">

          <div>
            <strong>
              Order ID
            </strong>

            <span>
              #{order.id}
            </span>
          </div>

          <div>
            <strong>
              Order Date
            </strong>

            <span>
              {order.date}
            </span>
          </div>

          <div>
            <strong>
              Order Total
            </strong>

            <span>
              $
              {Number(
                order.total || 0
              ).toFixed(2)}
            </span>
          </div>

        </div>

        {/* ================================
            BACK BUTTON
        ================================= */}

        <Link
          to="/orders"
          className="back-orders-link"
        >
          <button
            className="back-orders-btn"
            type="button"
          >
            ← Back to My Orders
          </button>
        </Link>

      </div>
    </div>
  );
}

export default OrderTracking;