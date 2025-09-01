
import React from 'react';
import './footer.css'; 

function Footer() {
  return (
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
  );
}

export default Footer;
