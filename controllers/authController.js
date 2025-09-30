const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return res.render('auth/register', {
        title: 'Register',
        error: 'All fields are required',
        formData: { username, email }
      });
    }

    if (password !== confirmPassword) {
      return res.render('auth/register', {
        title: 'Register',
        error: 'Passwords do not match',
        formData: { username, email }
      });
    }

    if (password.length < 6) {
      return res.render('auth/register', {
        title: 'Register',
        error: 'Password must be at least 6 characters',
        formData: { username, email }
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.render('auth/register', {
        title: 'Register',
        error: 'User already exists with this email or username',
        formData: { username, email }
      });
    }

    // Create new user
    const user = new User({ username, email, password });
    await user.save();

    res.redirect('/auth/login?registered=true');
  } catch (error) {
    console.error('Registration error:', error);
    res.render('auth/register', {
      title: 'Register',
      error: 'Registration failed. Please try again.',
      formData: req.body
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('auth/login', {
        title: 'Login',
        error: 'Please provide email and password',
        formData: { email }
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('auth/login', {
        title: 'Login',
        error: 'Invalid email or password',
        formData: { email }
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.render('auth/login', {
        title: 'Login',
        error: 'Invalid email or password',
        formData: { email }
      });
    }

    // Generate token and set cookie
    const token = generateToken(user._id);
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.redirect('/products');
  } catch (error) {
    console.error('Login error:', error);
    res.render('auth/login', {
      title: 'Login',
      error: 'Login failed. Please try again.',
      formData: req.body
    });
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/auth/login');
};

const renderRegister = (req, res) => {
  res.render('auth/register', {
    title: 'Register',
    error: null,
    formData: {}
  });
};

const renderLogin = (req, res) => {
  const registered = req.query.registered === 'true';
  res.render('auth/login', {
    title: 'Login',
    error: null,
    success: registered ? 'Registration successful! Please log in.' : null,
    formData: {}
  });
};

module.exports = {
  register,
  login,
  logout,
  renderRegister,
  renderLogin
};