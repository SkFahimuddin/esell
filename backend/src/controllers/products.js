
import Product from '../models/Product.js';
import Store from '../models/Store.js';

export const createProduct = async (req, res) => {
  try {
    const { storeId, title, description='', price, image='', stock=0 } = req.body;
    if (!storeId || !title || price == null) return res.status(400).json({ error: 'Missing fields' });
    const store = await Store.findById(storeId);
    if (!store) return res.status(404).json({ error: 'Store not found' });
    if (String(store.owner) !== req.user.id) return res.status(403).json({ error: 'Not your store' });
    const product = await Product.create({ store: storeId, title, description, price, image, stock });
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const listProducts = async (req, res) => {
  try {
    const { store } = req.query;
    const q = store ? { store } : {};
    const products = await Product.find(q).sort({ createdAt: -1 });
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};
