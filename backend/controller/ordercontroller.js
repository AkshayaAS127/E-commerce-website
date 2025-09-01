const Order = require("../schema/orderschema");
const Cart = require("../schema/cartschema");

const buyNow = async (req, res) => {
  const { userId, items, totalPrice } = req.body;

  if (!userId || !Array.isArray(items) || items.length === 0 || !totalPrice) {
    return res.status(400).json({ message: "Missing order info" });
  }

  try {
    
    const order = new Order({
      userId: String(userId), 
      items,
      totalPrice,
      status: "Placed",
    });

    await order.save();

    await Cart.findOneAndUpdate({ userId: String(userId) }, { items: [], totalPrice: 0 });

    res.status(200).json({ message: "Purchase successful!", order });
  } catch (error) {
    console.error("Error in buyNow:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


const orderHistory = async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(401).json({ message: "User not authenticated" });

  try {
    const orders = await Order.find({ userId: String(userId) })
      .populate("items.productId")
      .sort({ orderDate: -1 });
    res.status(200).json({ orders });
  } catch (error) {
    console.error("Error in orderHistory:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = { buyNow, orderHistory };
