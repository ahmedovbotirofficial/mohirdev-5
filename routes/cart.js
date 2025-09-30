const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

// Get cart
router.get('/', cartController.getCart);

// Add product to cart
router.post('/add/:productId', cartController.addToCart);

// Update cart item quantity
router.put('/update/:productId', cartController.updateCartItem);

// Remove product from cart
router.delete('/remove/:productId', cartController.removeFromCart);

module.exports = router;