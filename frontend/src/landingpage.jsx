import React from 'react';
import './landingpage.css';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <ul>
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Sign Up</Link></li>
        </ul>
      </nav>
      <header className="hero">
        <h1>Welcome to Our Website</h1>
        <p>Discover the best products and services</p>
        <Link to="/login">
          <button className="get-started-button">Shop Now</button>
        </Link>
      </header>
    </div>
  );
};

export default LandingPage;
