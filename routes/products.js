const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// 商品一覧を取得
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// 商品を追加（管理者用）
router.post('/', async (req, res) => {
    const { name , description, price, inventory } = req.body;
    try {
        const product = new Product({ name, description, price, inventory });
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// 商品購入（簡易版）
router.post('/purchase', async (req, res) => {
    const { productId, quantity } = req.body;
    try {
        const product = await Product.findById(productId);
        if (!product || product.inventory < quantity) {
            return res.status(400).json({ message: 'Product unavailable or insufficient stock' });
        }
        product.inventory -= quantity;
        await product.save();
        res.json({ message: 'Purchase successful' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;