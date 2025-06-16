const Product = require('../models/Product');

// @desc   Add a new product
// @route  POST /api/v1/products
// @access Public (or make it Protected later)
exports.addProduct = async (req, res) => {
  try {
    const { name, category, description, price, imageUrl, dataAiHint } = req.body;

    const newProduct = await Product.create({
      name,
      category,
      description,
      price,
      imageUrl,
      dataAiHint
    });

    return res.status(201).json({
      message: 'Product added successfully',
      product: newProduct
    });
  } catch (error) {
    console.error('❌ Error adding product:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc   Delete a product
// @route  DELETE /api/v1/products/:id
// @access Public (or make it Protected later)
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({
      message: 'Product deleted successfully',
      product: deletedProduct
    });
  } catch (error) {
    console.error('❌ Error deleting product:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Public
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(products);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
