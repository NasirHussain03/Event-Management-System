const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');

const isAdmin = (req,res,next)=> {
  if(req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
  next();
};

router.get('/users', auth, isAdmin, async (req,res)=>{
  const users = await User.find().select('-password');
  res.json(users);
});

router.get('/vendors', auth, isAdmin, async (req,res)=>{
  const vendors = await User.find({ role: 'vendor' }).select('-password');
  res.json(vendors);
});

router.get('/products', auth, isAdmin, async (req,res)=>{
  const products = await Product.find().populate('vendor','name email');
  res.json(products);
});

module.exports = router;
