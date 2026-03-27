const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Dashboard stats
router.get('/stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [[{ totalSales }]] = await db.query(
      "SELECT COALESCE(SUM(total_amount), 0) as totalSales FROM orders WHERE payment_status = 'paid'"
    );
    const [[{ totalOrders }]] = await db.query('SELECT COUNT(*) as totalOrders FROM orders');
    const [[{ totalProducts }]] = await db.query('SELECT COUNT(*) as totalProducts FROM products WHERE is_active = 1');
    const [[{ totalCustomers }]] = await db.query("SELECT COUNT(*) as totalCustomers FROM users WHERE role = 'customer'");
    const [[{ pendingOrders }]] = await db.query("SELECT COUNT(*) as pendingOrders FROM orders WHERE status = 'pending'");
    const [[{ lowStock }]] = await db.query('SELECT COUNT(*) as lowStock FROM products WHERE stock < 5 AND is_active = 1');

    // Recent orders
    const [recentOrders] = await db.query(
      `SELECT o.id, o.total_amount, o.status, o.created_at, u.name as customer_name 
       FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC LIMIT 5`
    );

    // Monthly sales
    const [monthlySales] = await db.query(
      `SELECT DATE_FORMAT(created_at, '%Y-%m') as month, SUM(total_amount) as sales, COUNT(*) as count
       FROM orders WHERE payment_status = 'paid' AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
       GROUP BY month ORDER BY month`
    );

    // Top products
    const [topProducts] = await db.query(
      `SELECT p.name, SUM(oi.quantity) as sold, SUM(oi.quantity * oi.price) as revenue
       FROM order_items oi JOIN products p ON oi.product_id = p.id
       GROUP BY p.id ORDER BY sold DESC LIMIT 5`
    );

    res.json({ totalSales, totalOrders, totalProducts, totalCustomers, pendingOrders, lowStock, recentOrders, monthlySales, topProducts });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all users (admin)
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Inventory report
router.get('/inventory', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.is_active = 1 ORDER BY p.stock ASC`
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Categories CRUD
router.get('/categories', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [cats] = await db.query('SELECT * FROM categories ORDER BY name');
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/categories', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description } = req.body;
    const [result] = await db.query('INSERT INTO categories (name, description) VALUES (?, ?)', [name, description]);
    res.status(201).json({ id: result.insertId, message: 'Category created' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
