import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './navbar.css';

function CustomNavbar() {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("id");
    navigate("/");
  };

  return (
    <nav className="custom-navbar">
      <ul className="custom-navbar-links">
        <li>
          <NavLink to="/home" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>
            Cart
          </NavLink>
        </li>
        <li>
          <NavLink to="/wishlist" className={({ isActive }) => isActive ? 'active' : ''}>
            Wishlist
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
            Profile
          </NavLink>
        </li>
        <li>
          <a href="/" onClick={handleLogout}>
            Logout
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default CustomNavbar;
