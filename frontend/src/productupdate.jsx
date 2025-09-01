import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./productupdate.css";

function ProductUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    ProductCategory: "",
    Products: "",
    Price: "",
    Description: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`http://localhost:3000/findone/${id}`);
        setFormData({
          ProductCategory: res.data.ProductCategory || "",
          Products: res.data.Products || "",
          Price: res.data.Price || "",
          Description: res.data.Description || "",
        });
        setCurrentImage(res.data.Image ? `http://localhost:3000/${res.data.Image}` : null);
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Failed to fetch product data.");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "Image") {
      setImageFile(files[0]);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError("");
    try {
      const updateData = new FormData();
      updateData.append("ProductCategory", formData.ProductCategory);
      updateData.append("Products", formData.Products);
      updateData.append("Price", formData.Price);
      updateData.append("Description", formData.Description);
      if (imageFile) {
        updateData.append("file", imageFile);
      }

      await axios.put(`http://localhost:3000/update/${id}`, updateData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product updated successfully!");
      navigate("/adminproduct");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Update failed.");
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;

  return (
    <div className="product-update-wrapper">
      <h2>Update Product</h2>
      {error && (
        <p className="error" style={{ backgroundColor: "#ffdddd", padding: "8px", borderRadius: "4px" }}>
          {error}
        </p>
      )}

      {currentImage && (
        <div className="image-preview">
          <img src={currentImage} alt="Current Product" className="current-product-image" />
        </div>
      )}

      <form className="product-update-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <label>
          Product Category:
          <input
            type="text"
            name="ProductCategory"
            value={formData.ProductCategory}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Product Name:
          <input
            type="text"
            name="Products"
            value={formData.Products}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Price:
          <input
            type="number"
            name="Price"
            value={formData.Price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </label>
        <label>
          Description:
          <textarea
            name="Description"
            value={formData.Description}
            onChange={handleChange}
            required
            rows={4}
          />
        </label>
        <label>
          Upload New Image:
          <input type="file" name="Image" accept="image/*" onChange={handleChange} />
          <small>If not changed, existing image will remain.</small>
        </label>
        <button type="submit" disabled={submitLoading}>
          {submitLoading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}

export default ProductUpdate;
