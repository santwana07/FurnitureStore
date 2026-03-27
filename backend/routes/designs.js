const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/designs';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Submit custom design request
router.post('/', authMiddleware, upload.single('reference_image'), async (req, res) => {
  try {
    const { title, description, material_preference, color_preference, dimensions, budget } = req.body;
    const reference_image = req.file ? `/uploads/designs/${req.file.filename}` : null;
    const [result] = await db.query(
      `INSERT INTO custom_designs (user_id, title, description, material_preference, color_preference, dimensions, budget, reference_image) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, title, description, material_preference, color_preference, dimensions, budget, reference_image]
    );
    res.status(201).json({ id: result.insertId, message: 'Design request submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get user's design requests
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const [designs] = await db.query(
      'SELECT * FROM custom_designs WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(designs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Get all design requests
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [designs] = await db.query(
      `SELECT cd.*, u.name as customer_name, u.email as customer_email 
       FROM custom_designs cd JOIN users u ON cd.user_id = u.id ORDER BY cd.created_at DESC`
    );
    res.json(designs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update design request status
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status, admin_notes, estimated_price } = req.body;
    await db.query(
      'UPDATE custom_designs SET status = ?, admin_notes = ?, estimated_price = ? WHERE id = ?',
      [status, admin_notes, estimated_price, req.params.id]
    );
    res.json({ message: 'Design request updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
