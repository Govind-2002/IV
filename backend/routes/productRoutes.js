const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET all products
router.get('/', productController.getAllProducts);

// POST a product
router.post('/', productController.addProduct);

// DELETE a product
router.delete('/:id', productController.deleteProduct);

module.exports = router;
