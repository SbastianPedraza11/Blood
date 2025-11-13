const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// 🟢 Obtener todos
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// 🟢 Crear
router.post("/", async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json({ message: "Producto creado con éxito" });
});

// 🟡 Actualizar
router.put("/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Producto actualizado con éxito" });
});

// 🔴 Eliminar
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Producto eliminado con éxito" });
});

module.exports = router;
