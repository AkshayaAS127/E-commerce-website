const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({
  ProductCategory: {
    type: String,
    required: true,
  },
  Products: {
    type: String,
    required: true,
  },
  Price: {
    type: Number,
    required: true,
  },
  Description: {
    type: String,
    required: true,
  },
  Image: {
    type: String,
    required: true,
  },
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
