const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

const validate = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) return res.status(400).json({ success: false, errors: result.array() });
  next();
};

router.post('/', protect, [
  body('orderItems').isArray({ min: 1 }),
  body('orderItems.*.product').isMongoId(),
  body('orderItems.*.weight').trim().notEmpty(),
  body('orderItems.*.quantity').isInt({ min: 1, max: 100 }),
  body('shippingAddress.name').notEmpty(),
  body('shippingAddress.email').isEmail(),
  body('shippingAddress.phone').matches(/^[6-9]\d{9}$/),
  body('shippingAddress.address').notEmpty(),
  body('shippingAddress.city').notEmpty(),
  body('shippingAddress.state').notEmpty(),
  body('shippingAddress.pinCode').matches(/^\d{6}$/),
  body('paymentMethod').isIn(['cod', 'simulated']),
], validate, async (req, res, next) => {
  try {
    const ids = [...new Set(req.body.orderItems.map((item) => item.product))];
    const products = await Product.find({ _id: { $in: ids }, isActive: true });
    const byId = new Map(products.map((product) => [String(product._id), product]));
    const calculatedItems = [];
    for (const item of req.body.orderItems) {
      const product = byId.get(item.product);
      if (!product) return res.status(400).json({ success: false, message: 'One or more products are unavailable' });
      const variant = product.weightVariants.find((entry) => entry.weight === item.weight);
      if (!variant) return res.status(400).json({ success: false, message: `Invalid weight variant for ${product.name}` });
      if (variant.stock < item.quantity) return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      calculatedItems.push({ product: product._id, name: product.name, image: product.images?.[0] || '', weight: variant.weight, price: variant.price, quantity: item.quantity });
    }

    const reservations = [];
    try {
      for (const item of calculatedItems) {
        const result = await Product.updateOne(
          { _id: item.product, weightVariants: { $elemMatch: { weight: item.weight, stock: { $gte: item.quantity } } } },
          { $inc: { 'weightVariants.$.stock': -item.quantity, stock: -item.quantity } }
        );
        if (result.modifiedCount !== 1) {
          await Promise.all(reservations.map((reservation) => Product.updateOne(
            { _id: reservation.product, 'weightVariants.weight': reservation.weight },
            { $inc: { 'weightVariants.$.stock': reservation.quantity, stock: reservation.quantity } }
          )));
          return res.status(409).json({ success: false, message: 'Stock changed while placing your order. Please refresh your cart.' });
        }
        reservations.push(item);
      }

    const subtotal = calculatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharges = subtotal >= 999 ? 0 : 75;
    const order = await Order.create({ user: req.user._id, orderItems: calculatedItems, shippingAddress: req.body.shippingAddress, paymentMethod: req.body.paymentMethod, paymentStatus: req.body.paymentMethod === 'simulated' ? 'pending' : 'pending', subtotal, deliveryCharges, totalAmount: subtotal + deliveryCharges });
    res.status(201).json({ success: true, order });
    } catch (error) {
      await Promise.all(reservations.map((reservation) => Product.updateOne(
        { _id: reservation.product, 'weightVariants.weight': reservation.weight },
        { $inc: { 'weightVariants.$.stock': reservation.quantity, stock: reservation.quantity } }
      )));
      throw error;
    }
  } catch (error) { next(error); }
});

router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) { next(error); }
});

router.get('/:id', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin'
      ? { _id: req.params.id }
      : { _id: req.params.id, user: req.user._id };
    const order = await Order.findOne(filter);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (error) { next(error); }
});

module.exports = router;
