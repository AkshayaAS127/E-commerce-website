import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './productdetailpage.css';

const heartOutline = "♡";
const heartFilled = "♥";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    if (location.state && location.state.product) {
      setProduct(location.state.product);
      setLoading(false);
    } else {
      axios.get(`http://localhost:3000/findone/${id}`)
        .then(res => {
          setProduct(res.data || null);
          setLoading(false);
        })
        .catch(() => {
          setProduct(null);
          setLoading(false);
        });
    }
  }, [id, location.state]);

  useEffect(() => {
    const checkInWishlist = async () => {
      const userId = localStorage.getItem("id");
      if (product && userId) {
        try {
          const res = await axios.post(
            "http://localhost:3000/wishlist/me",
            { userId },
            { headers: { "Content-Type": "application/json" } }
          );
          const wishlistProducts = res.data.products || [];
          setIsInWishlist(wishlistProducts.some(w => String(w._id || w.id) === String(product._id || product.id)));
        } catch {
          setIsInWishlist(false);
        }
      }
    };
    checkInWishlist();
  }, [product]);

  const toggleWishlist = async () => {
    const userId = localStorage.getItem("id");
    if (!userId || !product) {
      alert("Please log in to use wishlist!");
      return;
    }
    try {
      if (isInWishlist) {
        await axios.post(
          "http://localhost:3000/removewishlist",
          { productId: product._id || product.id, userId },
          { headers: { "Content-Type": "application/json" } }
        );
        setIsInWishlist(false);
      } else {
        await axios.post(
          "http://localhost:3000/addwishlist",
          { productId: product._id || product.id, userId },
          { headers: { "Content-Type": "application/json" } }
        );
        setIsInWishlist(true);
      }
      // Navigate to wishlist page after toggling
      navigate('/wishlist');
    } catch (e) {
      alert("Wishlist operation failed. Try again!");
    }
  };

  if (loading) {
    return <div className="product-detail-container"><h2>Loading...</h2></div>;
  }
  if (!product) {
    return (
      <div className="product-detail-container">
        <h2>Product not found</h2>
        <button className="btn-back" onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  const imageUrl = product.Image ? `http://localhost:3000/${product.Image}` : product.image;
  const name = product.Products || product.name || "No Name";
  const price = product.Price || product.price;
  const description = product.Description || product.description;
  const category = product.ProductCategory || product.category;

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <img src={imageUrl} alt={name} className="product-detail-image" />
        <div className="product-detail-content">
          <h2 className="product-detail-title">{name}</h2>
          <p className="product-detail-category">{category}</p>
          <p
            className="product-detail-price"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            {price !== undefined && price !== null
              ? `₹${Number(price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
              : 'Price Unavailable'}
            <span
              style={{
                fontSize: '1.6rem',
                color: isInWishlist ? '#ff416d' : '#999',
                cursor: 'pointer',
                userSelect: 'none',
                transition: 'color 0.3s',
              }}
              title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              onClick={toggleWishlist}
              role="button"
              aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isInWishlist ? heartFilled : heartOutline}
            </span>
          </p>
          <p className="product-detail-description">{description || 'No description available'}</p>
          <div className="product-detail-actions">
            <button className="btn-back" onClick={() => navigate(-1)}>Back</button>
            <button
              className="btn-buynow"
              onClick={() => alert(`Proceed to purchase ${name} for ₹${price}`)}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
