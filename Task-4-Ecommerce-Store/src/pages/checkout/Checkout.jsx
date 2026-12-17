import "./Checkout.css";

import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { CartContext } from "../../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    total,
    shipping,
    tax,
    clearCart,
  } = useContext(CartContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handlePlaceOrder = () => {
    if (isSubmitting) {
      return;
    }

    // =========================
    // CART VALIDATION
    // =========================

    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    // =========================
    // FORM VALIDATION
    // =========================

    const requiredFields = [
      {
        key: "fullName",
        label: "Full Name",
      },
      {
        key: "email",
        label: "Email Address",
      },
      {
        key: "phone",
        label: "Phone Number",
      },
      {
        key: "address",
        label: "Street Address",
      },
      {
        key: "city",
        label: "City",
      },
      {
        key: "zip",
        label: "ZIP Code",
      },
      {
        key: "country",
        label: "Country",
      },
    ];

    const emptyField = requiredFields.find(
      (field) => !formData[field.key].trim()
    );

    if (emptyField) {
      toast.error(
        `Please fill in ${emptyField.label} first.`
      );
      return;
    }

    // =========================
    // EMAIL VALIDATION
    // =========================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      toast.error(
        "Please enter a valid email address."
      );
      return;
    }

    // =========================
    // PHONE VALIDATION
    // =========================

    const phoneDigits =
      formData.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7) {
      toast.error(
        "Please enter a valid phone number."
      );
      return;
    }

    // =========================
    // PAYMENT VALIDATION
    // =========================

    if (!paymentMethod) {
      toast.error(
        "Please select a payment method."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const previousOrders =
        JSON.parse(
          localStorage.getItem("orders")
        ) || [];

      // =========================
      // ORDER ID
      // =========================

      const orderId = `ORD-${Date.now()}`;

      // =========================
      // PAYMENT STATUS
      // =========================
      //
      // No real payment gateway exists yet,
      // so online payments are also Pending.
      //
      // Cash on Delivery = Pending.
      // =========================

      const paymentStatus = "Pending";

      // =========================
      // CREATE ORDER
      // =========================

      const newOrder = {
        id: orderId,

        date: new Date().toLocaleDateString(),
        createdAt: new Date().toISOString(),

        status: "Processing",

        paymentMethod,

        paymentStatus,

        customer: {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          zip: formData.zip.trim(),
          country: formData.country.trim(),
        },

        products: cart.map((item) => ({
          ...item,
        })),

        shipping: Number(shipping) || 0,

        tax: Number(tax) || 0,

        total: Number(total) || 0,
      };

      // =========================
      // SAVE ORDERS
      // =========================

      const updatedOrders = [
        newOrder,
        ...previousOrders,
      ];

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      // Save latest order separately
      localStorage.setItem(
        "lastOrder",
        JSON.stringify(newOrder)
      );

      // =========================
      // CLEAR CART
      // =========================

      clearCart();

      // =========================
      // SUCCESS
      // =========================

      toast.success(
        "Order placed successfully!"
      );

      // =========================
      // GO TO SUCCESS PAGE
      // =========================

      navigate(
        `/order-success/${newOrder.id}`
      );

    } catch (error) {
      console.error(
        "Order placement error:",
        error
      );

      toast.error(
        "Something went wrong while placing your order."
      );

      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">

      <h1>
        Secure Checkout
      </h1>

      <div className="checkout-container">

        {/* =========================
            SHIPPING INFORMATION
        ========================== */}

        <div className="checkout-form">

          <h2>
            Shipping Information
          </h2>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="Full Name *"
            autoComplete="name"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email Address *"
            autoComplete="email"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Phone Number *"
            autoComplete="tel"
          />

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="Street Address *"
            autoComplete="street-address"
          />

          <div className="row">

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="City *"
              autoComplete="address-level2"
            />

            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleInputChange}
              placeholder="ZIP Code *"
              autoComplete="postal-code"
            />

          </div>

          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            placeholder="Country *"
            autoComplete="country-name"
          />

          {/* =========================
              PAYMENT METHOD
          ========================== */}

          <h2>
            Payment Method
          </h2>

          <div className="payment-methods">

            <label>
              <input
                type="radio"
                name="payment"
                value="Visa / MasterCard"
                checked={
                  paymentMethod ===
                  "Visa / MasterCard"
                }
                onChange={handlePaymentChange}
              />

              <span>
                💳 Visa / MasterCard
              </span>
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="PayPal"
                checked={
                  paymentMethod === "PayPal"
                }
                onChange={handlePaymentChange}
              />

              <span>
                🅿️ PayPal
              </span>
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="Apple Pay"
                checked={
                  paymentMethod === "Apple Pay"
                }
                onChange={handlePaymentChange}
              />

              <span>
                 Apple Pay
              </span>
            </label>

            <label className="cod-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={
                  paymentMethod ===
                  "Cash on Delivery"
                }
                onChange={handlePaymentChange}
              />

              <span>
                💵 Cash on Delivery
              </span>
            </label>

          </div>

          {/* =========================
              COD NOTICE
          ========================== */}

          {paymentMethod ===
            "Cash on Delivery" && (
            <div className="cod-notice">

              <strong>
                💵 Cash on Delivery
              </strong>

              <span>
                You will pay when your
                order is delivered.
              </span>

            </div>
          )}

          {/* =========================
              PLACE ORDER
          ========================== */}

          <button
            type="button"
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
          >

            {isSubmitting ? (
              <>
                <span className="checkout-spinner"></span>
                Processing Order...
              </>
            ) : (
              <>
                🔒 Place Order
              </>
            )}

          </button>

        </div>

        {/* =========================
            ORDER SUMMARY
        ========================== */}

        <div className="order-summary">

          <h2>
            Order Summary
          </h2>

          {cart.map((item) => (

            <div
              className="summary-row"
              key={item.id}
            >

              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                $
                {(
                  Number(item.price) *
                  Number(item.quantity)
                ).toFixed(2)}
              </span>

            </div>

          ))}

          <hr />

          <div className="summary-row">

            <span>
              Shipping
            </span>

            <span>
              $
              {Number(shipping).toFixed(2)}
            </span>

          </div>

          <div className="summary-row">

            <span>
              Tax
            </span>

            <span>
              $
              {Number(tax).toFixed(2)}
            </span>

          </div>

          <hr />

          <div className="summary-row total">

            <span>
              Grand Total
            </span>

            <span>
              $
              {Number(total).toFixed(2)}
            </span>

          </div>

          {paymentMethod && (
            <div className="selected-payment">

              <span>
                Payment Method
              </span>

              <strong>
                {paymentMethod}
              </strong>

              <small>
                Status: Pending
              </small>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Checkout;