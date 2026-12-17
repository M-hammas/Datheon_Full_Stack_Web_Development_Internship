import "./Login.css";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebookF,
  FaGithub,
  FaShoppingBag,
  FaShieldAlt,
  FaTruck,
  FaHeadset,
} from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const {
    login,
    googleLogin,
    facebookLogin,
  } = useContext(AuthContext);

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [socialLoading, setSocialLoading] =
    useState(false);

  const [remember, setRemember] =
    useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // EMAIL / PASSWORD LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    if (!form.password.trim()) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await login(
        form.email,
        form.password
      );

      toast.success("Welcome Back!");

      navigate("/");
    } catch (error) {
      switch (error.code) {
        case "auth/user-not-found":
          toast.error(
            "No account found with this email."
          );
          break;

        case "auth/wrong-password":
          toast.error("Incorrect password.");
          break;

        case "auth/invalid-email":
          toast.error(
            "Invalid email address."
          );
          break;

        case "auth/invalid-credential":
          toast.error(
            "Invalid email or password."
          );
          break;

        case "auth/too-many-requests":
          toast.error(
            "Too many attempts. Please try again later."
          );
          break;

        default:
          toast.error(
            error.message ||
              "Login failed."
          );
      }
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setSocialLoading(true);

      await googleLogin();

      toast.success(
        "Google Login Successful!"
      );

      navigate("/");
    } catch (error) {
      console.error(
        "Google Login Error:",
        error
      );

      switch (error.code) {
        case "auth/popup-closed-by-user":
          toast.info(
            "Google login was cancelled."
          );
          break;

        case "auth/popup-blocked":
          toast.error(
            "Google login popup was blocked by your browser."
          );
          break;

        case "auth/unauthorized-domain":
          toast.error(
            "This website domain is not authorized in Firebase."
          );
          break;

        case "auth/account-exists-with-different-credential":
          toast.error(
            "An account already exists with this email using another login method."
          );
          break;

        default:
          toast.error(
            error.message ||
              "Google login failed."
          );
      }
    } finally {
      setSocialLoading(false);
    }
  };

  // FACEBOOK LOGIN
  const handleFacebookLogin = async () => {
    try {
      setSocialLoading(true);

      await facebookLogin();

      toast.success(
        "Facebook Login Successful!"
      );

      navigate("/");
    } catch (error) {
      console.error(
        "Facebook Login Error:",
        error
      );

      switch (error.code) {
        case "auth/popup-closed-by-user":
          toast.info(
            "Facebook login was cancelled."
          );
          break;

        case "auth/popup-blocked":
          toast.error(
            "Facebook login popup was blocked by your browser."
          );
          break;

        case "auth/unauthorized-domain":
          toast.error(
            "This website domain is not authorized in Firebase."
          );
          break;

        case "auth/account-exists-with-different-credential":
          toast.error(
            "An account already exists with this email using another login method."
          );
          break;

        case "auth/operation-not-allowed":
          toast.error(
            "Facebook Login is not enabled in Firebase."
          );
          break;

        case "auth/invalid-credential":
          toast.error(
            "Facebook authentication credentials are invalid."
          );
          break;

        default:
          toast.error(
            error.message ||
              "Facebook login failed."
          );
      }
    } finally {
      setSocialLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}

        <div className="login-left">

          <div className="brand-logo">

            <FaShoppingBag />

            <h1>
              Ultra Commerce
            </h1>

          </div>

          <h2>
            Welcome Back
          </h2>

          <p>
            Shop smarter with premium products,
            secure checkout and lightning-fast
            delivery.
          </p>

          <div className="feature-list">

            <div className="feature-card">

              <FaShieldAlt />

              <span>
                100% Secure Payments
              </span>

            </div>

            <div className="feature-card">

              <FaTruck />

              <span>
                Fast Worldwide Delivery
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

        {/* RIGHT SIDE */}

        <div className="login-right">

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            <h2>
              Sign In
            </h2>

            <p>
              Login to continue shopping.
            </p>

            {/* EMAIL */}

            <div className="input-box">

              <FaEnvelope
                className="input-icon"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="input-box">

              <FaLock
                className="input-icon"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

            {/* OPTIONS */}

            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() =>
                    setRemember(
                      !remember
                    )
                  }
                />

                Remember Me

              </label>

              <Link
                to="/forgot-password"
                className="forgot-link"
              >
                Forgot Password?
              </Link>

            </div>

            {/* LOGIN */}

            <button
              type="submit"
              className="login-btn"
              disabled={
                loading ||
                socialLoading
              }
            >

              {loading
                ? "Signing In..."
                : "Login"}

            </button>

            {/* DIVIDER */}

            <div className="divider">

              <span>
                OR
              </span>

            </div>

            {/* SOCIAL LOGIN */}

            <div className="social-buttons">

              {/* GOOGLE */}

              <button
                type="button"
                className="social-btn google"
                onClick={
                  handleGoogleLogin
                }
                disabled={
                  loading ||
                  socialLoading
                }
              >

                <FaGoogle />

                {socialLoading
                  ? "Connecting..."
                  : "Continue with Google"}

              </button>

              {/* FACEBOOK */}

              <button
                type="button"
                className="social-btn facebook"
                onClick={
                  handleFacebookLogin
                }
                disabled={
                  loading ||
                  socialLoading
                }
              >

                <FaFacebookF />

                Continue with Facebook

              </button>

              {/* GITHUB */}

              <button
                type="button"
                className="social-btn github"
                onClick={() =>
                  toast.info(
                    "GitHub Login will be available soon."
                  )
                }
                disabled={
                  loading ||
                  socialLoading
                }
              >

                <FaGithub />

                Continue with GitHub

              </button>

            </div>

            {/* SIGN UP */}

            <div className="signup-link">

              Don't have an account?

              <Link to="/register">
                Create Account
              </Link>

            </div>

            {/* FOOTER */}

            <div className="login-footer">

              <p>
                By signing in, you agree to our
              </p>

              <div className="footer-links">

                <Link to="/terms">
                  Terms & Conditions
                </Link>

                <span>
                  |
                </span>

                <Link to="/privacy">
                  Privacy Policy
                </Link>

              </div>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;