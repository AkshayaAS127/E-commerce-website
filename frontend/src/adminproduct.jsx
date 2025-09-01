import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../src/adminnavbar";
import "./adminproduct.css";

function AdminProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/find2");
      const data = await res.json();
      setProducts(data.sample || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:3000/delete/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
        alert("Product deleted successfully");
      } else {
        alert("Failed to delete product");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleUpdateClick = (id) => {
    navigate(`/productupdate/${id}`);
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div className="admin-product-container">
        <AdminNavbar />
      <h2>Admin Product List</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Image</th>
            <th>Category</th>
            <th>Product</th>
            <th>Price</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => {
            const imageUrl = prod.Image ? `http://localhost:3000/${prod.Image}` : "";

            return (
              <tr key={prod._id}>
                <td>
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={prod.Products || "Product Image"}
                      style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 6 }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>{prod.ProductCategory}</td>
                <td>{prod.Products}</td>
                <td>₹{Number(prod.Price).toFixed(2)}</td>
                <td>{prod.Description}</td>
                <td>
                  <button onClick={() => handleUpdateClick(prod._id)}>Update</button>{" "}
                  <button onClick={() => handleDelete(prod._id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProduct;
