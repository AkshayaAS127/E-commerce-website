
import React from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../src/adminnavbar";
import "./adminhome.css";

function AdminHome() {
  const navigate = useNavigate();

  return (
    <div className="admin-home-wrapper">
    
      <AdminNavbar />

     
      <header className="admin-hero-section">
        <h1>Welcome, Admin</h1>
        <p>Manage products, categories, and view reports here.</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/addprod")}
        >
          ➕ Add Product
        </button>
      </header>

     
    </div>
  );
}

export default AdminHome;