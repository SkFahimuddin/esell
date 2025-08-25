
import Store from '../models/Store.js';
import slugify from 'slugify';

export const createStore = async (req, res) => {
  try {
    const { name, description='' } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const slug = slugify(name, { lower: true, strict: true });
    const exists = await Store.findOne({ $or: [{ name }, { slug }] });
    if (exists) return res.status(409).json({ error: 'Store already exists' });
    const store = await Store.create({ owner: req.user.id, name, slug, description });
    res.json(store);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const listStores = async (req, res) => {
  try {
    const { search='' } = req.query;
    const q = search ? { name: { $regex: search, $options: 'i' } } : {};
    const stores = await Store.find(q).sort({ createdAt: -1 });
    res.json(stores);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const getStoreBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const store = await Store.findOne({ slug });
    if (!store) return res.status(404).json({ error: 'Store not found' });
    res.json(store);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};
