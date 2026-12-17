import "./Profile.css";

import { useContext, useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaSave,
  FaCamera,
} from "react-icons/fa";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";

function Profile() {

  const { currentUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: currentUser?.displayName || "",
    email: currentUser?.email || "",
    phone: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSave = (e) => {

    e.preventDefault();

    toast.success("Profile Updated Successfully");

  };

  return (

    <div className="profile-page">

      <div className="profile-container">

        <div className="profile-header">

          <div className="profile-avatar">

            {currentUser?.photoURL ? (

              <img
                src={currentUser.photoURL}
                alt="Profile"
                className="profile-image"
              />

            ) : (

              <FaUserCircle className="profile-icon" />

            )}

            <button
              type="button"
              className="camera-btn"
            >

              <FaCamera />

            </button>

          </div>

          <div className="profile-info">

            <h2>

              {currentUser?.displayName || "User"}

            </h2>

            <p>

              {currentUser?.email}

            </p>

          </div>

        </div>

         <form
  className="profile-form"
  onSubmit={handleSave}
>     <div className="profile-input">

            <label>

              <FaUser />

              Full Name

            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />

          </div>

          <div className="profile-input">

            <label>

              <FaEnvelope />

              Email Address

            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              readOnly
            />

          </div>

          <div className="profile-input">

            <label>

              <FaPhone />

              Phone Number

            </label>

            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
            />

          </div>

          <button
            type="submit"
            className="save-profile-btn"
          >

            <FaSave />

            Save Changes

          </button>
                  </form>

      </div>

    </div>

  );

}

export default Profile;