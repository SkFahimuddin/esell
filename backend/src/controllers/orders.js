
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, qty }]
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'No items' });
    // Fetch products and compute totals
    const ids = items.map(i => i.productId);
    const prods = await Product.find({ _id: { $in: ids } }).populate('store');
    const cart = items.map(i => {
      const p = prods.find(pp => String(pp._id) === i.productId);
      if (!p) throw new Error('Product missing');
      const qty = Math.max(1, Number(i.qty||1));
      return { product: p._id, store: p.store._id, qty, price: p.price };
    });
    const total = cart.reduce((s,i)=> s + i.qty * i.price, 0);
    const order = await Order.create({ buyer: req.user.id, items: cart, total, status: 'pending' });
    res.json(order);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id }).sort({ createdAt: -1 }).populate('items.product');
    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};
