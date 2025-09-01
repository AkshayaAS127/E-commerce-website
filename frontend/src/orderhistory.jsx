import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CustomNavbar from "./navbar"; // import navbar
import Footer from "./footer";
import "./orderhistory.css";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      alert("Please log in to view orders.");
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get("http://localhost:3000/orders", { params: { userId } });
      if (res.data && Array.isArray(res.data.orders)) {
        setOrders(res.data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Failed to fetch orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <>
      <CustomNavbar />
      <div className="order-loading">Loading orders...</div>
      <Footer />
    </>
  );

  if (orders.length === 0) return (
    <>
      <CustomNavbar />
      <div className="empty-order-history">
        <div className="empty-icon">🛒</div>
        <h3>No Orders Found</h3>
        <p>You haven’t placed any orders yet. Start shopping now!</p>
      </div>
      <Footer />
    </>
  );

  return (
    <>
      <CustomNavbar />
      <div className="orderhistory-container">
        <main className="orderhistory-main">
          <h2>Your Order History</h2>
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <span className="order-date">
                  Order Date: {new Date(order.orderDate).toLocaleString()}
                </span>
                <span className={`order-status status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <div className="orderhistory-total">
                <strong>Total: ₹{order.totalPrice.toFixed(2)}</strong>
              </div>
              <table className="orderhistory-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price (₹)</th>
                    <th>Quantity</th>
                    <th>Subtotal (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => {
                    const product = item.productId;
                    const price = product?.Price || 0;
                    const imageUrl = product?.Image
                      ? `http://localhost:3000/${product.Image}`
                      : "https://via.placeholder.com/60";
                    const productName = product?.Products || "Product";
                    return (
                      <tr key={item._id || product?._id}>
                        <td className="orderhistory-product-info">
                          <img
                            src={imageUrl}
                            alt={productName}
                            className="orderhistory-product-image"
                            loading="lazy"
                          />
                          <span>{productName}</span>
                        </td>
                        <td>{price.toFixed(2)}</td>
                        <td>{item.quantity}</td>
                        <td>{(price * item.quantity).toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default OrderHistory;
