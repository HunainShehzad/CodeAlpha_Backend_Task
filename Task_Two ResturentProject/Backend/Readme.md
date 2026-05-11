README.md

# 🍽️ Restaurant Management Backend System

A complete backend system for managing restaurant operations using Node.js, Express.js, and MongoDB Atlas.

This project was developed to handle real restaurant workflows like menu management, order processing, table reservations, inventory handling, and admin authentication.

---

# 📌 Project Overview

The main purpose of this project is to simplify restaurant management by creating a centralized backend system.

The system allows:

* Managing menu items
* Placing customer orders
* Reserving restaurant tables
* Tracking inventory/stock
* Handling admin authentication
* Generating sales-related data

This backend follows a modular architecture so it can easily connect with a React frontend or mobile application in the future.

---

# 🚀 Technologies Used

## Backend

* Node.js
* Express.js

## Database

* MongoDB Atlas
* Mongoose

## Authentication

* JWT (JSON Web Token)
* bcryptjs

## API Testing

* Postman

---

# 📂 Project Structure

```bash
restaurant-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── inventoryController.js
│   ├── menuController.js
│   ├── orderController.js
│   ├── reservationController.js
│   ├── reportController.js
│   └── tableController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── Inventory.js
│   ├── Menu.js
│   ├── Order.js
│   ├── Reservation.js
│   ├── Table.js
│   └── User.js
│
├── routes/
│   ├── authRoutes.js
│   ├── inventoryRoutes.js
│   ├── menuRoutes.js
│   ├── orderRoutes.js
│   ├── reservationRoutes.js
│   ├── reportRoutes.js
│   └── tableRoutes.js
│
├── utils/
│   └── helpers.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

---

# 🧠 How the System Works

## 1. Menu Management

The admin can:

* Add new food items
* Update menu items
* View all menu items
* Manage pricing

Example:

```json
{
  "name": "Burger",
  "price": 500,
  "category": "Fast Food"
}
```

---

## 2. Order Processing

When a customer places an order:

* The system creates a new order
* Calculates total price automatically
* Stores order information in MongoDB
* Reduces inventory quantity automatically

This helps automate restaurant operations.

---

## 3. Table Management

The system tracks:

* Table numbers
* Capacity
* Availability status

This prevents double bookings.

---

## 4. Reservation System

Customers can reserve tables.

The backend checks:

* Whether the table is available
* Reservation timing
* Customer information

Once reserved, the table becomes unavailable.

---

## 5. Inventory Management

Inventory tracks restaurant stock.

Examples:

* Burger buns
* Cheese
* Chicken
* Drinks

The quantity automatically updates after every order.

Low-stock alerts can also be added in future improvements.

---

# 🔐 Authentication System

This project includes a simple admin authentication system.

Features:

* Single admin login
* Password hashing using bcryptjs
* JWT token generation
* Protected routes

The password is never stored in plain text.

---

# 🛡️ Security Features

The backend includes:

* JWT authentication
* Password hashing
* Protected API routes
* Environment variables using .env
* Centralized error handling

---

# 🔌 API Endpoints

## Authentication

### Login

```http
POST /api/auth/login
```

---

## Menu APIs

### Get Menu

```http
GET /api/menu
```

### Add Menu Item

```http
POST /api/menu
```

---

## Orders APIs

### Create Order

```http
POST /api/orders
```

---

## Tables APIs

### Get Tables

```http
GET /api/tables
```

### Add Table

```http
POST /api/tables
```

---

## Reservations APIs

### Reserve Table

```http
POST /api/reservations
```

---

## Inventory APIs

### Get Inventory

```http
GET /api/inventory
```

### Update Inventory

```http
PUT /api/inventory/:id
```

---

# ⚙️ Installation Guide

## 1. Clone Repository

```bash
git clone YOUR_REPOSITORY_LINK
```

---

## 2. Move into Project Folder

```bash
cd restaurant-backend
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Create .env File

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
PORT=5000
```

---

## 5. Run Server

```bash
npm run dev
```

Expected Output:

```bash
MongoDB Connected
Server running on 5000
```

---

# 🧪 Testing APIs

Use Postman to test APIs.

Recommended flow:

1. Login admin
2. Copy JWT token
3. Add token in Authorization header
4. Test protected APIs

---

# 🎯 Features Summary

✅ Menu Management

✅ Order Processing

✅ Inventory Handling

✅ Table Reservations

✅ Admin Authentication

✅ Protected APIs

✅ MongoDB Atlas Integration

✅ Modular Backend Structure

---

# 💡 Future Improvements

Possible future upgrades:

* React frontend dashboard
* Real-time notifications
* Online payment integration
* QR code menu system
* Multi-admin support
* Email notifications
* Analytics dashboard

---

# 👨‍💻 Developer Notes

This project was created as a learning and internship backend project.

The architecture was designed to keep the code:

* Clean
* Modular
* Scalable
* Easy to maintain

Every module is separated properly to improve readability and future expansion.

---

# 📚 Learning Outcomes

Through this project, the following concepts were practiced:

* REST APIs
* CRUD Operations
* MongoDB Relationships
* Authentication & Authorization
* Middleware Usage
* Error Handling
* Backend Architecture
* Cloud Database Integration

---

# 🤝 Contribution

Contributions and suggestions are welcome.

Feel free to fork the repository and improve the project.

---

# 📄 License

This project is for educational and internship purposes.

---

# ⭐ Final Note

This backend system demonstrates how a real restaurant management workflow can be automated using modern backend technologies.

The project focuses on simplicity, scalability, and practical real-world backend implementation.
