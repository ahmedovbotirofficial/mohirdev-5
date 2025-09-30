const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const placeOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    // Validate shipping address
    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({
        error: 'Please provide complete shipping address'
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Verify all products are still available
    for (const item of cart.items) {
      if (!item.product.inStock || item.product.stockQuantity < item.quantity) {
        return res.status(400).json({
          error: `Product "${item.product.name}" is not available in requested quantity`
        });
      }
    }

    // Create order items and calculate total
    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price
    }));

    const totalAmount = cart.items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);

    // Create order
    const order = new Order({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress
    });

    await order.save();

    // Update product stock quantities
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.product._id,
        { $inc: { stockQuantity: -item.quantity } }
      );
    }

    // Clear cart
    await Cart.findOneAndDelete({ user: req.user._id });

    // If it's an AJAX request, return JSON
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.json({
        success: true,
        message: 'Order placed successfully',
        orderId: order._id
      });
    }

    res.redirect('/orders');
  } catch (error) {
    console.error('Error placing order:', error);
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.status(500).json({ error: 'Failed to place order' });
    }
    res.redirect('/cart');
  }
};

const getOrderHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalOrders = await Order.countDocuments({ user: req.user._id });
    const totalPages = Math.ceil(totalOrders / limit);

    res.render('orders/index', {
      title: 'Order History',
      orders,
      currentPage: page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.render('error', {
      title: 'Error',
      message: 'Failed to load order history'
    });
  }
};

const getOrderDetails = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('items.product');

    if (!order) {
      return res.render('error', {
        title: 'Not Found',
        message: 'Order not found'
      });
    }

    res.render('orders/details', {
      title: `Order #${order._id}`,
      order
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.render('error', {
      title: 'Error',
      message: 'Failed to load order details'
    });
  }
};

module.exports = {
  placeOrder,
  getOrderHistory,
  getOrderDetails
};