const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const User = require('../models/User');

// vendor profile
router.get('/me', auth, async (req,res)=>{
  if(req.user.role !== 'vendor') return res.status(403).json({ msg: 'Only vendors' });
  const vendor = await User.findById(req.user.id).select('-password');
  res.json(vendor);
});

// vendor products
router.get('/products', auth, async (req,res)=>{
  if(req.user.role !== 'vendor') return res.status(403).json({ msg: 'Only vendors' });
  const products = await Product.find({ vendor: req.user.id });
  res.json(products);
});

module.exports = router;
