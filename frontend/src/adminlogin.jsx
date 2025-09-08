import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./adminlogin.css";

function AdminLogin() {
  const [form, setForm] = useState({ Email: "", Password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.Email || !form.Password) {
      setError("Please fill in all fields");
      return;
    }

    setError("");

    try {

      const response = await axios.post("http://localhost:3000/admin/login", form);

      
      if (response.data && response.data.id) {
        localStorage.setItem("id", response.data.id);
        localStorage.setItem("role", response.data.role || "user");

        alert("Login successful!");
        navigate("/adminhome"); 
      } else {
        setError("Unexpected response from server.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <>
      <div className="admin-backdrop"></div>
      <div className="admin-login-container">
        <h2 className="admin-login-header">Admin Login</h2>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <input
            className="form-input"
            type="email"
            name="Email"
            placeholder="Email"
            value={form.Email}
            onChange={handleChange}
            required
          />
          <input
            className="form-input"
            type="password"
            name="Password"
            placeholder="Password"
            value={form.Password}
            onChange={handleChange}
            required
          />
          {error && <p className="error">{error}</p>}
          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default AdminLogin;
