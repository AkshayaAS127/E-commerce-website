import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomNavbar from "./navbar";
import Footer from "./footer";
import "./homepage.css";
import "./cart.css";

function Cart() {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("id");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      setCart({ items: [], totalPrice: 0 });
      setLoading(false);
      return;
    }
    const fetchCart = async () => {
      try {
        const res = await fetch(`http://localhost:3000/cart?userId=${userId}`);
        const data = await res.json();
        setCart(data.cart || { items: [], totalPrice: 0 });
      } catch {
        setCart({ items: [], totalPrice: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, [userId]);

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      const res = await fetch("http://localhost:3000/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          quantity: newQuantity,
          userId,
        }),
      });
      const data = await res.json();
      if (res.ok) setCart(data.cart);
      else alert(data.message || "Failed to update cart");
    } catch {
      alert("Error updating cart");
    }
  };

  const increaseQuantity = (productId) => {
    const item = cart.items.find((i) => i.productId._id === productId);
    if (!item) return;
    updateQuantity(productId, item.quantity + 1);
  };

  const decreaseQuantity = (productId) => {
    const item = cart.items.find((i) => i.productId._id === productId);
    if (!item || item.quantity <= 1) return;
    updateQuantity(productId, item.quantity - 1);
  };

  const removeItem = async (productId) => {
    try {
      const res = await fetch(
        `http://localhost:3000/remove/${productId}?userId=${userId}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.ok) setCart(data.cart);
      else alert(data.message || "Failed to remove item");
    } catch {
      alert("Error removing item");
    }
  };

  const handleCheckout = () => {
    const orderProducts = cart.items.map(({ productId, quantity }) => ({
      ...productId,
      quantity,
    }));
    navigate("/order", { state: { orderProducts } });
  };

  const handleBuyNow = (product, quantity) => {
    const productWithQty = { ...product, quantity };
    navigate("/order", { state: { orderProducts: [productWithQty] } });
  };

  if (loading)
    return (
      <>
        <CustomNavbar />
        <div className="cart-loading">
          <h2>Loading cart...</h2>
        </div>
        <Footer />
      </>
    );

  if (!cart.items.length)
    return (
      <>
        <CustomNavbar />
        <div className="cart-empty">
          <h2>Your cart is empty 🛒</h2>
          <button onClick={() => navigate("/products")} className="back-link">
            ← Continue shopping
          </button>
        </div>
        <Footer />
      </>
    );

  return (
    <>
      <CustomNavbar />
      <div className="cart-page">
        <h1>Your Cart</h1>
        <div className="cart-items">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price (₹)</th>
                <th>Quantity</th>
                <th>Subtotal (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item.productId._id}>
                  <td data-label="Image">
                    <img
                      src={
                        item.productId.Image
                          ? `http://localhost:3000/${item.productId.Image}`
                          : "https://via.placeholder.com/80"
                      }
                      alt={item.productId.Products || "Product Image"}
                      className="cart-item-img"
                    />
                  </td>
                  <td data-label="Product">
                    {item.productId.Products || "Unnamed Product"}
                  </td>
                  <td data-label="Price">
                    ₹{item.productId.Price?.toFixed(2) || "0.00"}
                  </td>
                  <td data-label="Quantity">
                    <div className="quantity-control">
                      <button onClick={() => decreaseQuantity(item.productId._id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.productId._id)}>+</button>
                    </div>
                  </td>
                  <td data-label="Subtotal">
                    ₹{(item.productId.Price * item.quantity).toFixed(2)}
                  </td>
                  <td data-label="Actions">
                    <div className="cart-actions">
                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item.productId._id)}
                      >
                        Remove
                      </button>
                      <button
                        className="buy-now-btn"
                        onClick={() =>
                          handleBuyNow(item.productId, item.quantity)
                        }
                      >
                        Buy Now
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="cart-summary">
          <h2>Total: ₹{cart.totalPrice.toFixed(2)}</h2>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Cart;
