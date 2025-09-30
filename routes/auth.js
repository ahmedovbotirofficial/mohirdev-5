const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Render forms
router.get('/register', authController.renderRegister);
router.get('/login', authController.renderLogin);

// Handle form submissions
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

module.exports = router;