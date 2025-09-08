import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './productlistpage.css';
import Footer from "./footer";


const categories = ['All', 'Fashion', 'Electronics', 'Beauty', 'Sports', 'Books'];

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/find2')
      .then(res => res.json())
      .then(data => setProducts(data.sample || []))
      .catch(() => setProducts([]));
  }, []);

  const handleImageClick = (product) => {
    const id = product._id || product.id;
    navigate(`/product/${id}`, { state: { product } });
  };

  const handleAddToCart = async (product) => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      alert("You need to be logged in.");
      return;
    }
    const productId = product._id || product.id;
    try {
      const res = await fetch("http://localhost:3000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          quantity: 1,
          userId,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Product added to cart");
        navigate("/cart");
      } else {
        alert(data.message || "Failed to add to cart");
      }
    } catch {
      alert("Error adding to cart");
    }
  };

  const filteredProducts = products.filter(product => {
    const name = product.Products || product.name || "";
    const category = product.ProductCategory || product.category || "";
    const matchesSearch = name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="productlist-container">
      <nav className="productlist-navbar">
        <div className="productlist-logo"></div>
        <ul className="productlist-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/cart">Cart</a></li>
          <li><a href="/wishlist">Wishlist</a></li>
          <li><a href="/profile">Profile</a></li>
          <li><a href="/">Logout</a></li>
        </ul>
      </nav>

      <div className="productlist-categories">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <main className="productlist-main">
        <h2>All Products</h2>
        <div className="productlist-searchbar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search products"
          />
        </div>
        <div className="productlist-grid">
          {filteredProducts.length > 0 ? filteredProducts.map(product => {
            const id = product._id || product.id;
            const name = product.Products || product.name;
            const price = product.Price || product.price;
            const description = product.Description || product.description;
            const category = product.ProductCategory || product.category;
            const imageUrl = product.Image ? `http://localhost:3000/${product.Image}` : product.image;
            return (
              <div className="productlist-card" key={id}>
                <img
                  src={imageUrl}
                  alt={name}
                  className="productlist-image"
                  onClick={() => handleImageClick(product)}
                  style={{ cursor: 'pointer' }}
                />
                <h3 className="productlist-name">{name}</h3>
                <p className="productlist-description">{description}</p>
                <div className="product-price-group" style={{ marginBottom: '14px' }}>
                  <span className="productlist-price">
                    ₹{price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <button
                  className="productlist-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            );
          }) : (
            <p className="no-products-msg">No products found.</p>
          )}
        </div>
      </main>

      <Footer /> 
    </div>
  );
}

export default ProductListPage;