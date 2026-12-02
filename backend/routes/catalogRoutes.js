const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const Category = require('../models/Category');
const { protect, adminOnly } = require('../middleware/auth');

const validate = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) return res.status(400).json({ success: false, errors: result.array() });
  next();
};
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

router.get('/products', async (req, res, next) => {
  try {
    const activeCategories = await Category.find({ isActive: true }).distinct('_id');
    const filter = { isActive: true, category: { $in: activeCategories } };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.$text = { $search: req.query.search };
    const products = await Product.find(filter).populate('category', 'name slug').sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, products });
  } catch (error) { next(error); }
});
router.get('/products/:id', async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true }).populate('category', 'name slug isActive');
    if (!product || !product.category?.isActive) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (error) { next(error); }
});
router.post('/products', protect, adminOnly, [
  body('name').trim().notEmpty(),
  body('description').trim().notEmpty(),
  body('category').isMongoId(),
], validate, async (req, res, next) => {
  try {
    const product = await Product.create({ ...req.body, slug: req.body.slug || slugify(req.body.name) });
    res.status(201).json({ success: true, product });
  } catch (error) { next(error); }
});
router.put('/products/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.name && !updates.slug) updates.slug = slugify(updates.name);
    const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (error) { next(error); }
});
router.delete('/products/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) { next(error); }
});

router.get('/categories', async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    res.json({ success: true, categories });
  } catch (error) { next(error); }
});
router.post('/categories', protect, adminOnly, [body('name').trim().notEmpty()], validate, async (req, res, next) => {
  try {
    const category = await Category.create({ ...req.body, slug: req.body.slug || slugify(req.body.name) });
    res.status(201).json({ success: true, category });
  } catch (error) { next(error); }
});
router.put('/categories/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.name && !updates.slug) updates.slug = slugify(updates.name);
    const category = await Category.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, category });
  } catch (error) { next(error); }
});
router.delete('/categories/:id', protect, adminOnly, async (req, res, next) => {
  try {
    if (await Product.exists({ category: req.params.id })) {
      return res.status(409).json({ success: false, message: 'Move or delete products in this category before deleting it' });
    }
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Category deleted' });
  } catch (error) { next(error); }
});

module.exports = router;
