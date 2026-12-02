const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
router.post('/', [
  body('name').trim().notEmpty(),
  body('email').isEmail(),
  body('subject').trim().notEmpty(),
  body('message').trim().notEmpty(),
], async (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) return res.status(400).json({ success: false, errors: result.array() });
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json({ success: true, contact });
  } catch (error) { next(error); }
});
module.exports = router;
