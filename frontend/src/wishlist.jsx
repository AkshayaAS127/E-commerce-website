import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CustomNavbar from './navbar';
import Footer from './footer';
import './homepage.css';
import "./wishlist.css";

function WishList() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const navigate = useNavigate();

  // Helper to validate MongoDB ObjectId format (24 hex chars)
  const isValidObjectId = (id) => {
    return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);
  };

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const userId = localStorage.getItem("id"); 
        if (!userId) {
          setWishlistItems([]);
          return;
        }
        const res = await axios.post(
          "http://localhost:3000/wishlist/me",
          { userId },
          { headers: { "Content-Type": "application/json" } }
        );
        setWishlistItems(res.data.products || []);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
        setWishlistItems([]);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemoveFromWishlist = async (productId) => {
    try {
      const userId = localStorage.getItem("id");
      if (!userId) {
        alert("Please log in to remove items from wishlist.");
        return;
      }
      if (!isValidObjectId(productId)) {
        alert("Invalid product ID");
        return;
      }
      await axios.post(
        "http://localhost:3000/removewishlist",
        { productId, userId },
        { headers: { "Content-Type": "application/json" } }
      );
      setWishlistItems(prev => prev.filter(item => (item._id?.toString() || item.id?.toString()) !== productId));
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      alert("Failed to remove from wishlist.");
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const userId = localStorage.getItem("id");
      if (!userId) {
        alert("Please log in to add items to cart.");
        return;
      }
      const productId = product._id?.toString() || product.id?.toString();
      if (!isValidObjectId(productId)) {
        alert("Invalid product ID");
        return;
      }
      await axios.post(
        "http://localhost:3000/add",
        { productId, quantity: 1, userId },
        { headers: { "Content-Type": "application/json" } }
      );
      alert("Added to cart!");
      navigate("/cart");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart.");
    }
  };

  return (
    <>
      <CustomNavbar />
      <div className="page-container wishlist-container">
        <main className="wishlist-main">
          <h2>Your Wishlist</h2>
          {wishlistItems.length === 0 ? (
            <p>Your wishlist is empty.</p>
          ) : (
            <div className="wishlist-grid">
              {wishlistItems.map((item) => {
                const productId = item._id?.toString() || item.id?.toString();
                if (!productId) return null; // Skip if no valid product ID

                const price = item.Price ?? item.price ?? 0;

                let imageUrl = "";
                if (item.Image && typeof item.Image === "object" && item.Image.filename) {
                  imageUrl = `http://localhost:3000/${item.Image.filename}`;
                } else if (typeof item.Image === "string") {
                  imageUrl = `http://localhost:3000/${item.Image}`;
                } else if (item.image) {
                  imageUrl = item.image;
                } else {
                  imageUrl = "https://via.placeholder.com/200x150?text=No+Image";
                }
                const productName = item.Products || item.name || "Unnamed Product";
                return (
                  <div className="wishlist-card" key={productId}>
                    <img src={imageUrl} alt={productName} className="wishlist-image" />
                    <h3>{productName}</h3>
                    <p>₹{Number(price).toFixed(2)}</p>
                    <div className="wishlist-actions">
                      <button
                        className="btn-add-cart"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveFromWishlist(productId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}

export default WishList;
