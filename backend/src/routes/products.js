const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');

// get all products
router.get('/', async (req,res)=>{
  try{
    const products = await Product.find().populate('vendor','name email');
    res.json(products);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// get product by id
router.get('/:id', async (req,res)=>{
  try{
    const product = await Product.findById(req.params.id).populate('vendor','name email');
    if(!product) return res.status(404).json({ msg: 'Product not found' });
    res.json(product);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// create product (vendor)
router.post('/', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'vendor') return res.status(403).json({ msg: 'Only vendors can create products' });
    const { title, description, price, quantity, category, images } = req.body;
    const product = new Product({ vendor: req.user.id, title, description, price, quantity, category, images });
    await product.save();
    res.json(product);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// update product (vendor or admin)
router.put('/:id', auth, async (req,res)=>{
  try{
    const product = await Product.findById(req.params.id);
    if(!product) return res.status(404).json({ msg: 'Not found' });
    if(req.user.role !== 'admin' && product.vendor.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// delete product
router.delete('/:id', auth, async (req,res)=>{
  try{
    const product = await Product.findById(req.params.id);
    if(!product) return res.status(404).json({ msg: 'Not found' });
    if(req.user.role !== 'admin' && product.vendor.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Product removed' });
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
