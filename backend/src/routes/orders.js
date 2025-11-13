const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, total, shipping } = req.body;
    if (!items || !items.length) return res.status(400).json({ msg: 'No items' });

    const populatedItems = [];
    for (const it of items) {
      const prod = await Product.findById(it.product);
      if (!prod) return res.status(404).json({ msg: `Product ${it.product} not found` });
      populatedItems.push({ product: prod._id, qty: it.qty, price: it.price });
      // Optional: decrement stock
      // prod.quantity = Math.max(0, prod.quantity - it.qty);
      // await prod.save();
    }

    const order = new Order({
      user: req.user.id,
      items: populatedItems,
      total,
      shipping
    });

    await order.save();
    await order.populate({ path: 'items.product', select: 'title price' });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get my orders
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).populate({ path: 'items.product', select: 'title price' });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Admin: list all orders
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate('user','name email').populate({ path: 'items.product', select: 'title price' });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
