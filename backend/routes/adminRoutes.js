const router = require('express').Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Category = require('../models/Category');
const { protect, adminOnly } = require('../middleware/auth');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) return callback(new Error('Only image files are allowed'));
    callback(null, true);
  },
});

router.post('/upload', protect, adminOnly, (req, res, next) => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ success: false, message: 'Configure Cloudinary credentials to upload images' });
  }
  imageUpload.single('image')(req, res, (uploadError) => {
    if (uploadError) {
      return res.status(400).json({ success: false, message: uploadError.message });
    }
    if (!req.file) return res.status(400).json({ success: false, message: 'Select an image to upload' });

    cloudinary.config({
      cloud_name: CLOUDINARY_CLOUD_NAME,
      api_key: CLOUDINARY_API_KEY,
      api_secret: CLOUDINARY_API_SECRET,
    });
    const stream = cloudinary.uploader.upload_stream({ folder: 'rohtash-sweets' }, (error, result) => {
      if (error) return next(error);
      res.json({ success: true, url: result.secure_url });
    });
    stream.end(req.file.buffer);
  });
});

router.get('/products', protect, adminOnly, async (req, res, next) => {
  try {
    const products = await Product.find().populate('category', 'name slug').sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (error) { next(error); }
});
router.get('/categories', protect, adminOnly, async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json({ success: true, categories });
  } catch (error) { next(error); }
});

router.get('/orders', protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) { next(error); }
});
router.patch('/orders/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.orderStatus }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (error) { next(error); }
});

router.get('/dashboard', protect, adminOnly, async (req, res, next) => {
  try {
    const [products, orders, customers, revenue] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    ]);
    const recentOrders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, stats: { products, orders, customers, revenue: revenue[0]?.total || 0 }, recentOrders });
  } catch (error) { next(error); }
});
router.get('/customers', protect, adminOnly, async (req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, customers });
  } catch (error) { next(error); }
});
module.exports = router;
