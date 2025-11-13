const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  description: { type: String },
  stock: { type: Number, required: true, default: 0 }, 
  categoria: { type: String, default: "general" }
});

module.exports = mongoose.model("Product", productSchema);
