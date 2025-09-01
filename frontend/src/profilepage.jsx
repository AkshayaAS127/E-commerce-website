import React, { useState, useEffect } from "react";
import CustomNavbar from "./navbar"; 
import "./ProfilePage.css";
import Footer from './footer';
import axios from "axios";

function ProfilePage() {
  const userId = localStorage.getItem("id");

  const [form, setForm] = useState({
    Name: "",
    Email: "",
    Number: "",
    Address: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!userId) {
      setError("User not logged in.");
      setLoading(false);
      return;
    }
    async function fetchProfile() {
      try {
        const res = await axios.get(`http://localhost:3000/users/${userId}`);
        setForm({
          Name: res.data.Name || "",
          Email: res.data.Email || "",
          Number: res.data.Number || "",
          Address: res.data.Address || "",
        });
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to fetch profile data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    if (!userId) {
      setError("User not logged in.");
      return;
    }
    if (!form.Name || !form.Email || !form.Number || !form.Address) {
      setError("Please fill all fields");
      return;
    }
    try {
      await axios.put(`http://localhost:3000/users/${userId}`, {
        Name: form.Name,
        Email: form.Email,
        Number: form.Number,
        Address: form.Address,
      });
      setSuccessMsg("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update profile. Please try again."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("id");
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <>
        <CustomNavbar />
        <div
          className="profile-simple-container"
          style={{
            minHeight: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p>Loading profile...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <CustomNavbar />
      <div className="profile-simple-page-container">
        <form className="profile-simple-form" onSubmit={handleUpdate}>
          <h2>My Profile</h2>

          {error && <div className="form-error">{error}</div>}
          {successMsg && <div className="form-success">{successMsg}</div>}

          <div className="form-group">
            <label>Name</label>
            <input
              name="Name"
              value={form.Name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="Email"
              type="email"
              value={form.Email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Number</label>
            <input
              name="Number"
              value={form.Number}
              onChange={handleChange}
              placeholder="Enter your phone"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              name="Address"
              value={form.Address}
              onChange={handleChange}
              placeholder="Enter your address"
              rows={3}
            ></textarea>
          </div>

          <div className="button-group">
            <button type="submit">Update Profile</button>
            <button type="button" className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </form>
      
      </div>
             <Footer /> 
    </>
  );
}

export default ProfilePage;
