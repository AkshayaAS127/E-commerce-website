import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './homepage.css';

const categories = ['All', 'Fashion', 'Electronics', 'Beauty', 'Sports', 'Home', 'Books'];

const heartOutline = "♡";
const heartFilled = "♥";

function Homepage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const userId = localStorage.getItem('id');

  
  useEffect(() => {
    fetch('http://localhost:3000/find2')
      .then(res => res.json())
      .then(data => setProducts(data.sample || []))
      .catch(() => setProducts([]));
  }, []);

  
  useEffect(() => {
    async function fetchWishlist() {
      if (!userId) {
        setWishlist([]);
        return;
      }
      try {
        const res = await axios.post(
          "http://localhost:3000/wishlist/me",
          { userId },
          { headers: { "Content-Type": "application/json" } }
        );
        const wishlistProducts = res.data.products || [];
        const productIds = wishlistProducts.map(p => String(p._id || p.id));
        setWishlist(productIds);
      } catch {
        setWishlist([]);
      }
    }
    fetchWishlist();
  }, [userId]);

  const filteredProducts = products.filter(product => {
    const name = product.Products || product.name || '';
    const category = product.ProductCategory || product.category || '';
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = async (product) => {
    if (!userId) {
      alert("Please log in to add items to cart.");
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
        alert("Added to cart!");
        navigate("/cart");
      } else {
        alert(data.message || "Failed to add to cart");
      }
    } catch (err) {
      alert("Error adding to cart");
    }
  };

  const toggleWishlist = async (product) => {
    if (!userId) {
      alert("Please log in to use wishlist!");
      return;
    }
    const productId = product._id || product.id;
    const inWishlist = wishlist.includes(String(productId));
    try {
      if (inWishlist) {
        await axios.post(
          "http://localhost:3000/removewishlist",
          { productId, userId },
          { headers: { "Content-Type": "application/json" } }
        );
        setWishlist(prev => prev.filter(id => id !== String(productId)));
      } else {
        await axios.post(
          "http://localhost:3000/addwishlist",
          { productId, userId },
          { headers: { "Content-Type": "application/json" } }
        );
        setWishlist(prev => [...prev, String(productId)]);
      }
    } catch {
      alert("Wishlist operation failed. Try again!");
    }
  };

  return (
    <div className="homepage-container">
      <nav className="navbars">
        <div className="navbar-logo">Store</div>
        <ul className="navbar-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/cart">Cart</a></li>
          <li><a href="/wishlist">Wishlist</a></li>
          <li><a href="/profile">Profile</a></li>
          <li><a href="/Logout">Logout</a></li>
        </ul>
      </nav>

      <section className="banner-section">
        <div className="banner-content">
          <h1>Welcome to Store</h1>
          <p>Find the best products curated for you</p>
          <button className="btn-shop" onClick={() => navigate('/products')}>Shop Now</button>
        </div>
      </section>

      <main className="products-section">
        <h2>Our Products</h2>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <section className="deal-of-day">
          <h2>Deal of the Day</h2>
          <p>Get 25% off on all Electronics products today! Don't miss out on exclusive discounts on headphones, smart watches, and more.</p>
          <button className="btn-shop" onClick={() => setSelectedCategory('Electronics')}>Shop Electronics Deals</button>
        </section>

        <div className="products-grid">
          {filteredProducts.length > 0 ? filteredProducts.map(product => {
            const name = product.Products || product.name || "";
            const desc = product.Description || product.description || "";
            const price = product.Price || product.price || 0;
            const img = product.Image ? `http://localhost:3000/${product.Image}` : (product.image || "");
            const id = product._id || product.id;
            const inWishlist = wishlist.includes(String(id));
            return (
              <div key={id} className="product-card">
                <img
                  src={img}
                  alt={name}
                  className="product-image"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/product/${id}`, { state: { product } })}
                />
                <h3 className="product-name">{name}</h3>
                <p className="product-description">{desc || 'No description available'}</p>
                <div className="product-price-group" style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="product-price">₹{price.toFixed(2)}</span>
                  <span
                    style={{
                      fontSize: '1.6rem',
                      color: inWishlist ? '#ff416d' : '#999',
                      cursor: 'pointer',
                      userSelect: 'none',
                      transition: 'color 0.3s',
                      marginLeft: '10px',
                      marginTop:'-17px'
                    }}
                    title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    onClick={() => toggleWishlist(product)}
                    role="button"
                    aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    {inWishlist ? heartFilled : heartOutline}
                  </span>
                </div>
                <button className="btn-add-cart" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            );
          }) : (
            <p>No products found.</p>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-title">Top Brands</div>
        <div className="brand-logos">
          <img src="https://tse2.mm.bing.net/th/id/OIP.ZRONvRllaSV6Dzv52zNF3gHaEK?pid=Api&P=0&h=180" alt="Nike" className="brand-logo" />
          <img src="https://tse3.mm.bing.net/th/id/OIP.aw4ynosen6elgMpjUjaUBwHaEK?pid=Api&P=0&h=180" alt="Adidas" className="brand-logo" />
          <img src="https://tse1.mm.bing.net/th/id/OIP.955iUJ0gRGJN5c7wIKVU4gHaEK?pid=Api&P=0&h=180" alt="Apple" className="brand-logo" />
          <img src="https://www.pngarts.com/files/3/Samsung-Logo-Transparent-Image.gif" alt="Samsung" className="brand-logo" />
          <img src="https://logos-world.net/wp-content/uploads/2020/04/Sony-Logo-1962-1969.png" alt="Sony" className="brand-logo" />
        </div>
        <div className="footer-links-section">
          <div className="footer-column">
            <h4>Store</h4>
            <a href="/">Home</a>
            <a href="/products">Shop</a>
            <a href="/wishlist">Wishlist</a>
            <a href="/cart">Cart</a>
          </div>
          <div className="footer-column">
            <h4>Help</h4>
            <a href="/contact">Contact Us</a>
            <a href="/faq">FAQs</a>
            <a href="/returns">Returns</a>
            <a href="/shipping">Shipping Info</a>
          </div>
          <div className="footer-column">
            <h4>About Us</h4>
            <a href="/about">Our Story</a>
            <a href="/careers">Careers</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy Policy</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
