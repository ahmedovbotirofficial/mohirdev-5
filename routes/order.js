const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Get order history
router.get('/', orderController.getOrderHistory);

// Get order details
router.get('/:id', orderController.getOrderDetails);

// Place order
router.post('/place', orderController.placeOrder);

module.exports = router;