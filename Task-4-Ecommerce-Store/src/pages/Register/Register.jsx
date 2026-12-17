import "./Register.css";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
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

function Register() {

  const navigate = useNavigate();

  const {
    register,
    googleLogin,
  } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [acceptTerms, setAcceptTerms] =
    useState(false);

  const [newsletter, setNewsletter] =
    useState(true);

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const passwordStrength = () => {

    if (form.password.length < 6)
      return "Weak";

    if (form.password.length < 10)
      return "Medium";

    return "Strong";

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!form.username.trim()) {
      toast.error("Please enter a username.");
      return;
    }

    if (!form.email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    if (!form.phone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (!acceptTerms) {
      toast.error("Please accept Terms & Conditions.");
      return;
    }

    try {

      setLoading(true);

      await register(
        form.name,
        form.email,
        form.password
      );

      toast.success("Account created successfully!");

      navigate("/login");

    } catch (error) {

      switch (error.code) {

        case "auth/email-already-in-use":
          toast.error("This email is already registered.");
          break;

        case "auth/invalid-email":
          toast.error("Invalid email address.");
          break;

        case "auth/weak-password":
          toast.error("Password is too weak.");
          break;

        default:
          toast.error(error.message);

      }

    } finally {

      setLoading(false);

    }

  };

  const handleGoogleSignup = async () => {

    try {

      await googleLogin();

      toast.success("Google Sign Up Successful!");

      navigate("/");

    } catch (error) {

      toast.error(error.message);

    }

  };
  return (

  <div className="register-page">

    <div className="register-container">

      {/* LEFT */}

      <div className="register-left">

        <div className="brand-logo">

          <FaShoppingBag />

          <h1>Ultra Commerce</h1>

        </div>

        <h2>Create Account</h2>

        <p>
          Join thousands of happy customers
          shopping securely around the world.
        </p>

        <div className="feature-list">

          <div className="feature-card">
            <FaShieldAlt />
            <span>100% Secure Shopping</span>
          </div>

          <div className="feature-card">
            <FaTruck />
            <span>Fast Worldwide Delivery</span>
          </div>

          <div className="feature-card">
            <FaHeadset />
            <span>24/7 Premium Support</span>
          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="register-right">

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >

          <h2>Create Account</h2>

          <p>
            Fill in your details below.
          </p>

          <div className="input-box">

            <FaUser className="input-icon" />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-box">

            <FaUser className="input-icon" />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-box">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-box">

            <FaPhone className="input-icon" />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-box">

            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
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
                setShowPassword(!showPassword)
              }
            >

              {showPassword
                ? <FaEyeSlash />
                : <FaEye />}

            </button>

          </div>

          <div className="strength-box">

            Password Strength :

            <span
              className={
                passwordStrength().toLowerCase()
              }
            >
              {passwordStrength()}
            </span>

          </div>

          <div className="input-box">

            <FaLock className="input-icon" />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >

              {showConfirmPassword
                ? <FaEyeSlash />
                : <FaEye />}

            </button>

          </div>
                    <label className="check-row">

            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={() =>
                setAcceptTerms(!acceptTerms)
              }
            />

            I agree to the
            <Link to="/terms">
              {" "}Terms & Conditions
            </Link>

          </label>

          <label className="check-row">

            <input
              type="checkbox"
              checked={newsletter}
              onChange={() =>
                setNewsletter(!newsletter)
              }
            />

            Subscribe to our Newsletter

          </label>

          <button
            type="submit"
            className="register-btn"
            disabled={loading}
          >

            {loading
              ? "Creating Account..."
              : "Create Account"}

          </button>

          <div className="divider">

            <span>OR</span>

          </div>

          <div className="social-buttons">

            <button
              type="button"
              className="social-btn google"
              onClick={handleGoogleSignup}
            >

              <FaGoogle />

              Continue with Google

            </button>

            <button
              type="button"
              className="social-btn facebook"
              onClick={() =>
                toast.info(
                  "Facebook Sign In will be added soon."
                )
              }
            >

              <FaFacebookF />

              Continue with Facebook

            </button>

            <button
              type="button"
              className="social-btn github"
              onClick={() =>
                toast.info(
                  "GitHub Sign In will be added soon."
                )
              }
            >

              <FaGithub />

              Continue with GitHub

            </button>

          </div>

          <div className="signup-link">

            Already have an account?

            <Link to="/login">

              Login

            </Link>

          </div>

          <div className="login-footer">

            <p>

              By creating an account you agree to our

            </p>

            <div className="footer-links">

              <Link to="/terms">

                Terms & Conditions

              </Link>

              <span>|</span>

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

export default Register;