import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../src/adminnavbar";

import "./addproduct.css";

function AddProduct() {
  const [form, setForm] = useState({
    ProductCategory: "",
    Products: "",
    Price: "",
    Description: "", 
  });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (
      !form.ProductCategory ||
      !form.Products ||
      !form.Price ||
      !form.Description || 
      !file
    ) {
      setMessageType("error");
      setMessage("Please fill all fields and select an image.");
      return;
    }

    const data = new FormData();
    data.append("ProductCategory", form.ProductCategory);
    data.append("Products", form.Products);
    data.append("Price", form.Price);
    data.append("Description", form.Description);  
    data.append("file", file);

    try {
      const response = await fetch("http://localhost:3000/save", {
        method: "POST",
        body: data,
      });
      const result = await response.json();
      if (response.ok) {
        setMessageType("success");
        setMessage("Product added successfully!");
        setTimeout(() => navigate("/adminproduct"), 1200);
      } else {
        setMessageType("error");
        setMessage(result.message || "Failed to add product.");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error. Try again later.");
    }
  };

  return (
    <div className="admin-home-wrapper">
      <AdminNavbar />
      <section className="addproduct-section">
        <h2>Add New Product</h2>
        <form className="addproduct-form" onSubmit={handleSubmit} encType="multipart/form-data">
          <label>
            Category:
            <select name="ProductCategory" value={form.ProductCategory} onChange={handleChange} required>
              <option value="">Select Category</option>
              <option value="Fashion">Fashion</option>
              <option value="Electronics">Electronics</option>
              <option value="Beauty">Beauty</option>
              <option value="Sports">Sports</option>
              <option value="Books">Books</option>
            </select>
          </label>

          <label>
            Product Name:
            <input type="text" name="Products" value={form.Products} onChange={handleChange} required />
          </label>

          <label>
            Price:
            <input type="number" name="Price" value={form.Price} onChange={handleChange} required min={1} />
          </label>

          <label>
            Description:
            <textarea
              name="Description"
              value={form.Description}
              onChange={handleChange}
              required
              rows={4}
            />
          </label>

          <label>
            Image:
            <input type="file" accept="image/*" onChange={handleFileChange} required />
          </label>

          <button type="submit" className="btn btn-primary">
            Add Product
          </button>

          {message && <p className={`message ${messageType}`}>{message}</p>}
        </form>
      </section>
    
    </div>
  );
}

export default AddProduct;
