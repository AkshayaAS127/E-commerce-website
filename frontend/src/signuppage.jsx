import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import './signuppage.css';

function SignupPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword || !form.phone || !form.address) {
      setError('Please fill out all fields.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const dataToSend = {
        Name: form.name.trim(),
        Email: form.email.trim(),
        Password: form.password,
        Number: form.phone.trim(),
        Address: form.address.trim(),
      };

      await axios.post('http://localhost:3000/saveorder', dataToSend);

      setModalVisible(true);

      setForm({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        address: ''
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoToLogin = () => {
    setModalVisible(false);
    window.location.href = '/login';
  };

  return (
    <div>
      <nav className="navbar">
        <ul>
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
          <li><NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>Login</NavLink></li>
          <li><NavLink to="/signup" className={({ isActive }) => isActive ? "active" : ""}>Sign Up</NavLink></li>
        </ul>
      </nav>

      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <h2>Sign Up</h2>
          {error && <div className="login-error">{error}</div>}

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              autoComplete="tel"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your address"
              rows={3}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="signup-link">
            Already have an account? <NavLink to="/login">Login</NavLink>
          </p>
        </form>

        {modalVisible && (
          <div className="modal-overlay" role="dialog" aria-modal="true" tabIndex={-1} onClick={handleGoToLogin}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3>Account created successfully!</h3>
              <button onClick={handleGoToLogin} className="modal-button">Go to Login</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SignupPage;
