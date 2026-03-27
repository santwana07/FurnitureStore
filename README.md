# 🪑 FurnishCo - Furniture Store Management System

**Second Year Project | Autumn 2025/26**  
**Team:** Santwana Thapa, Asmita Shahi, Sujan Siwakoti, Tushar Koirala  
**Submitted to:** Mr. Kamesh Chaudhary

---

## Tech Stack
- **Frontend:** React.js (with React Router, Socket.IO Client, Recharts)
- **Backend:** Node.js + Express.js + Socket.IO
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)

---

## Features
- ✅ User Registration & Login (JWT Auth)
- ✅ Product Catalog with Search & Filter
- ✅ Shopping Cart
- ✅ Multi-step Checkout with Payment
- ✅ Order Tracking & History
- ✅ Custom Design Requests with Image Upload
- ✅ Real-time Chat Support (Socket.IO)
- ✅ Admin Dashboard with Sales Charts
- ✅ Admin Product/Inventory/Order Management
- ✅ Admin Custom Design Review
- ✅ Admin User Management

---

## Setup Instructions

### 1. Database Setup
```bash
# Login to MySQL
mysql -u root -p

# Run the schema
source /path/to/furniture/backend/config/schema.sql
```

### 2. Backend Setup
```bash
cd furniture/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=furniture_store
# JWT_SECRET=any_random_secret_string
# PORT=5000
# CLIENT_URL=http://localhost:3000

# Start the server
npm run dev
```

### 3. Frontend Setup
```bash
cd furniture/frontend

# Install dependencies
npm install

# Start the React app
npm start
```

---

## Default Login Credentials

| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@furniture.com | admin123 |

Register as a customer from the Register page.

---

## Project Structure

```
furniture/
├── backend/
│   ├── config/
│   │   ├── db.js          # MySQL pool connection
│   │   └── schema.sql     # Database schema & seed data
│   ├── middleware/
│   │   └── auth.js        # JWT middleware
│   ├── routes/
│   │   ├── auth.js        # Login, Register, Profile
│   │   ├── products.js    # Product CRUD
│   │   ├── cart.js        # Cart management
│   │   ├── orders.js      # Order placement & tracking
│   │   ├── designs.js     # Custom design requests
│   │   ├── admin.js       # Admin dashboard stats
│   │   └── chat.js        # Chat message endpoints
│   ├── uploads/           # Uploaded images
│   ├── server.js          # Main server + Socket.IO
│   └── .env.example
│
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.js   # Auth state
        │   └── CartContext.js   # Cart state
        ├── components/
        │   ├── Navbar.js
        │   ├── Footer.js
        │   └── ProductCard.js
        └── pages/
            ├── Home.js
            ├── Products.js
            ├── ProductDetail.js
            ├── Cart.js
            ├── Checkout.js
            ├── Login.js / Register.js
            ├── Profile.js
            ├── Orders.js / OrderDetail.js
            ├── CustomDesign.js / MyDesigns.js
            ├── ChatPage.js
            └── admin/
                ├── Dashboard.js
                ├── Products.js
                ├── Orders.js
                ├── Designs.js
                ├── Inventory.js
                ├── Chat.js
                └── Users.js
```

---

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login | Public |
| GET | /api/auth/profile | Get profile | User |
| GET | /api/products | Get all products (with filters) | Public |
| POST | /api/products | Create product | Admin |
| PUT | /api/products/:id | Update product | Admin |
| DELETE | /api/products/:id | Delete product | Admin |
| GET | /api/cart | Get user cart | User |
| POST | /api/cart | Add to cart | User |
| PUT | /api/cart/:id | Update quantity | User |
| DELETE | /api/cart/:id | Remove item | User |
| POST | /api/orders | Place order | User |
| GET | /api/orders/my | User's orders | User |
| GET | /api/orders | All orders | Admin |
| PUT | /api/orders/:id/status | Update order status | Admin |
| POST | /api/designs | Submit design request | User |
| GET | /api/designs/my | User's designs | User |
| GET | /api/admin/stats | Dashboard stats | Admin |
| GET | /api/admin/inventory | Inventory report | Admin |

---

## Methodology: Scrum
The project follows the Scrum framework with 7 sprints:
1. **Sprint 1:** User Authentication
2. **Sprint 2:** Product & Inventory Management
3. **Sprint 3:** Custom Design Feature
4. **Sprint 4:** Add to Cart & Orders
5. **Sprint 5:** Payment Integration
6. **Sprint 6:** Chat System & Map
7. **Sprint 7:** Dashboard & User Roles
