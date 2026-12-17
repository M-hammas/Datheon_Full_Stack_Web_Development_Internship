import "./ForgotPassword.css";

import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";

import {
  FaEnvelope,
  FaArrowLeft,
  FaPaperPlane,
  FaShoppingBag,
  FaShieldAlt,
  FaHeadset,
  FaLock,
} from "react-icons/fa";

function ForgotPassword() {

  const { resetPassword } =
    useContext(AuthContext);

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!email.trim()) {

      toast.error("Please enter your email address.");

      return;

    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      toast.error("Please enter a valid email.");

      return;

    }

    try {

      setLoading(true);

      await resetPassword(email);

      toast.success(
        "Password reset email has been sent successfully."
      );

      setEmail("");

    }

    catch (error) {

      switch (error.code) {

        case "auth/user-not-found":

          toast.error(
            "Account not found with this email."
          );

          break;

        case "auth/invalid-email":

          toast.error(
            "Invalid email address."
          );

          break;

        case "auth/too-many-requests":

          toast.error(
            "Too many requests. Please try again later."
          );

          break;

        default:

          toast.error(error.message);

      }

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="forgot-page">

      <div className="forgot-container">

        {/* LEFT */}

        <div className="forgot-left">

          <div className="brand-logo">

            <FaShoppingBag />

            <h1>Ultra Commerce</h1>

          </div>

          <h2>

            Forgot Password?

          </h2>

          <p>

            Don't worry.

            Enter your registered email address

            and we'll send you a secure password reset link.

          </p>

          <div className="feature-list">

            <div className="feature-card">

              <FaLock />

              <span>

                Secure Password Recovery

              </span>

            </div>

            <div className="feature-card">

              <FaShieldAlt />

              <span>

                Protected Account Security

              </span>

            </div>

            <div className="feature-card">

              <FaHeadset />

              <span>

                24/7 Customer Support

              </span>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="forgot-right">

          <form

            className="forgot-form"

            onSubmit={handleSubmit}

          >

            <h2>

              Reset Password

            </h2>

            <p>

              Enter the email associated with your account.

            </p>
                        <div className="input-box">

              <FaEnvelope className="input-icon" />

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

            <button
              type="submit"
              className="reset-btn"
              disabled={loading}
            >

              <FaPaperPlane />

              {loading
                ? "Sending Reset Link..."
                : "Send Reset Link"}

            </button>

            <div className="forgot-links">

              <Link
                to="/login"
                className="back-link"
              >

                <FaArrowLeft />

                Back to Login

              </Link>

              <Link
                to="/"
                className="home-link"
              >

                Back to Home

              </Link>

            </div>

            <div className="help-box">

              <h4>

                Need Help?

              </h4>

              <p>

                If you don't receive the password reset email
                within a few minutes, please check your Spam,
                Junk or Promotions folder.

              </p>

              <p>

                Make sure you entered the same email address
                that you used while creating your Ultra Commerce
                account.

              </p>

            </div>          </form>

        </div>

      </div>

    </div>

  );

}

export default ForgotPassword;