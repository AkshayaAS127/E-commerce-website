import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import axios from 'axios';
import './login.css';

function Login() {
  const [form, setForm] = useState({ Email: '', Password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.Email || !form.Password) {
      setError('Both fields are required.');
      return;
    }

    setError('');

    try {
      const response = await axios.post('http://localhost:3000/login', form);

      if (response.data && response.data.id) {
        localStorage.setItem('id', response.data.id);
        alert('Login successful!');
        navigate('/home');
      } else {
        setError('Unexpected response from server.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="page-wrapper">
      <nav className="navbar">
        <ul>
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
          <li><NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>Login</NavLink></li>
          <li><NavLink to="/signup" className={({ isActive }) => isActive ? "active" : ""}>Sign Up</NavLink></li>
        </ul>
      </nav>

      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>E-Commerce Login</h2>
          {error && <div className="login-error">{error}</div>}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="Password"
              value={form.Password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>
          <button type="submit">Login</button>
          <p className="signup-link">
            Don't have an account? <NavLink to="/signup">Sign up</NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
