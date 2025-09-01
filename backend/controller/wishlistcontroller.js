const mongoose = require("mongoose");
const Wishlist = require("../schema/wishlistschema");
const Product = require("../schema/productschema");


const addToWishlist = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "UserId or productId missing" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid userId or productId" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const userObjectId = new mongoose.Types.ObjectId(userId);
    let wishlist = await Wishlist.findOne({ user: userObjectId });

    if (!wishlist) {
      wishlist = new Wishlist({ user: userObjectId, products: [productId] });
    } else {
      if (wishlist.products.some((p) => p.toString() === productId)) {
        return res.status(409).json({ message: "Product already in wishlist" });
      }
      wishlist.products.push(productId);
    }

    await wishlist.save();
    res.status(200).json({ message: "Product added to wishlist", wishlist });
  } catch (error) {
    console.error("Add to wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const getWishlist = async (req, res) => {
  try {
    const userId = req.body.userId || req.user?.id;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const wishlist = await Wishlist.findOne({ user: userObjectId }).populate("products");
    if (!wishlist) return res.status(200).json({ products: [] });

    res.status(200).json({ products: wishlist.products });
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.body.userId || req.user?.id;
    const { productId } = req.body;
    if (!userId || !productId) {
      return res.status(400).json({ message: "UserId or productId missing" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid userId or productId" });
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const wishlist = await Wishlist.findOne({ user: userObjectId });
    if (!wishlist) return res.status(404).json({ message: "Wishlist not found" });

    const index = wishlist.products.findIndex((p) => p.toString() === productId);
    if (index === -1) {
      return res.status(404).json({ message: "Product not found in wishlist" });
    }

    wishlist.products.splice(index, 1);
    await wishlist.save();
    res.status(200).json({ message: "Product removed from wishlist" });
  } catch (error) {
    console.error("Remove from wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addToWishlist, getWishlist, removeFromWishlist };
