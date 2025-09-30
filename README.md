# E-Commerce Application

A full-stack e-commerce application built with Express.js, MongoDB (Mongoose), and EJS templating engine following the MVC (Model-View-Controller) architecture pattern.

## Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Secure password hashing with bcryptjs
- Session management with HTTP-only cookies

### 🛍️ Product Management
- Product catalog with pagination
- Product search and category filtering
- Detailed product views
- Stock management

### 🛒 Shopping Cart
- Add/remove products from cart
- Update product quantities
- Real-time cart total calculation
- Persistent cart storage

### 📦 Order Management
- Secure checkout process
- Order placement with shipping details
- Order history and tracking
- Order status updates

### 🎨 User Interface
- Responsive design with Bootstrap 5
- Clean and modern UI/UX
- Interactive elements with smooth animations
- Mobile-friendly interface

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating, Bootstrap 5, Vanilla JavaScript
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Project Structure

```
e-commerce-app/
├── controllers/          # Business logic controllers
│   ├── authController.js     # Authentication logic
│   ├── productController.js  # Product management
│   ├── cartController.js     # Shopping cart logic
│   └── orderController.js    # Order processing
├── models/              # Database models
│   ├── User.js             # User schema
│   ├── Product.js          # Product schema
│   ├── Cart.js             # Cart schema
│   └── Order.js            # Order schema
├── views/               # EJS templates
│   ├── layout/
│   │   └── main.ejs        # Main layout template
│   ├── auth/               # Authentication views
│   ├── products/           # Product views
│   ├── cart/               # Cart views
│   └── orders/             # Order views
├── routes/              # Express route definitions
│   ├── auth.js             # Authentication routes
│   ├── product.js          # Product routes
│   ├── cart.js             # Cart routes
│   └── order.js            # Order routes
├── public/              # Static assets
│   ├── css/
│   │   └── style.css       # Custom styles
│   └── js/
│       └── main.js         # Client-side JavaScript
├── middleware/          # Custom middleware
│   └── auth.js             # Authentication middleware
├── scripts/
│   └── seedData.js         # Database seeding script
├── app.js               # Main application file
└── package.json         # Dependencies and scripts
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-commerce-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Seed the database (optional)**
   ```bash
   node scripts/seedData.js
   ```

6. **Start the application**
   
   For development:
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

7. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `node scripts/seedData.js` - Seed the database with sample products

## API Endpoints

### Authentication
- `GET /auth/login` - Login page
- `POST /auth/login` - Process login
- `GET /auth/register` - Registration page
- `POST /auth/register` - Process registration
- `GET /auth/logout` - Logout user

### Products
- `GET /products` - List all products (with search/filter)
- `GET /products/:id` - Get product details

### Cart (Protected Routes)
- `GET /cart` - View cart
- `POST /cart/add/:productId` - Add product to cart
- `PUT /cart/update/:productId` - Update cart item quantity
- `DELETE /cart/remove/:productId` - Remove item from cart

### Orders (Protected Routes)
- `GET /orders` - View order history
- `GET /orders/:id` - View order details
- `POST /orders/place` - Place new order

## Security Features

- Password hashing using bcryptjs
- JWT-based authentication with HTTP-only cookies
- Protected routes with authentication middleware
- Input validation and sanitization
- CORS protection

## Database Schema

### User Model
- username (String, required, unique)
- email (String, required, unique)
- password (String, required, hashed)

### Product Model
- name (String, required)
- description (String, required)
- price (Number, required)
- imageUrl (String, required)
- category (String, required)
- inStock (Boolean, default: true)
- stockQuantity (Number, default: 1)

### Cart Model
- user (ObjectId, ref: User)
- items (Array of product references with quantities)

### Order Model
- user (ObjectId, ref: User)
- items (Array of order items)
- totalAmount (Number, required)
- status (String, enum: pending/processing/shipped/delivered/cancelled)
- shippingAddress (Object with address fields)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

**Mentor Umar Forsiy**

---

Built with ❤️ using Express.js, MongoDB, and EJS