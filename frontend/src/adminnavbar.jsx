
import React from "react";
import { useNavigate } from "react-router-dom";
import "./adminnavbar.css";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
   
    navigate("/admin"); 
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-logo">Admin Dashboard</div>
      <ul className="admin-nav-links">
        <li onClick={() => navigate("/adminhome")}>Home</li>
        <li onClick={() => navigate("/adminproduct")}>Products</li>
        <li onClick={handleLogout}>Logout</li>
      </ul>
    </nav>
  );
}

export default AdminNavbar;
