import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import CustomNavbar from "./navbar"; 
import Footer from "./footer";
import "./order.css";

function Order() {
  const [orderItems, setOrderItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  
  const getImageUrl = (item) => {
    if (item.Image && typeof item.Image === "object" && item.Image.filename) {
      return `http://localhost:3000/${item.Image.filename}`;
    }
    if (item.Image && typeof item.Image === "string") {
      return `http://localhost:3000/${item.Image}`;
    }
    if (item.image) {
      return item.image;
    }
    return "https://via.placeholder.com/100x100?text=No+Image";
  };

  useEffect(() => {
    if (location.state && location.state.orderProducts) {
      setOrderItems(location.state.orderProducts);
      const total = location.state.orderProducts.reduce(
        (sum, item) =>
          typeof item.Price === "number" && typeof item.quantity === "number"
            ? sum + item.Price * item.quantity
            : sum,
        0
      );
      setTotalPrice(total);
    } else {
      setOrderItems([]);
      setTotalPrice(0);
    }
  }, [location.state]);

  const handlePlaceOrder = async () => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      alert("You must be logged in to place an order.");
      return;
    }

    try {
      const body = {
        userId,
        items: orderItems.map(({ _id, quantity }) => ({
          productId: _id,
          quantity,
        })),
        totalPrice,
      };

      const res = await axios.post("http://localhost:3000/buynow", body);

      if (res.status === 200) {
        alert("Order placed successfully!");
        navigate("/orderhistory");
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Unexpected error occurred. Please try again.");
    }
  };

  return (
    <>
      <CustomNavbar />
      <div className="order-container">
        <main className="order-main">
          <h2>Order Summary</h2>

          {orderItems.length === 0 ? (
            <p>Your order cart is empty.</p>
          ) : (
            <>
              <table className="order-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price (₹)</th>
                    <th>Quantity</th>
                    <th>Subtotal (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {orderItems.map((item) => (
                    <tr key={item._id || item.id}>
                      <td className="order-product-info">
                        <img
                          src={getImageUrl(item)}
                          alt={item.Products || item.name}
                          className="order-product-image"
                        />
                        <span>{item.Products || item.name}</span>
                      </td>
                      <td>
                        {typeof item.Price === "number"
                          ? item.Price.toFixed(2)
                          : "0.00"}
                      </td>
                      <td>{item.quantity}</td>
                      <td>
                        {typeof item.Price === "number" &&
                        typeof item.quantity === "number"
                          ? (item.Price * item.quantity).toFixed(2)
                          : "0.00"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="order-total">
                <strong>Total: ₹{totalPrice.toFixed(2)}</strong>
              </div>

              <div className="order-buttons">
                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
                <button className="back-btn" onClick={() => navigate(-1)}>
                  Back
                </button>
              </div>
            </>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Order;
