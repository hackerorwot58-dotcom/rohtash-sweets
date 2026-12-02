require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required to seed the database');
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding the admin account');
  }
  await mongoose.connect(process.env.MONGODB_URI);

  const adminEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
  if (!(await User.exists({ email: adminEmail }))) {
    await User.create({ name: 'Rohtash Admin', email: adminEmail, phone: '9876543210', password: process.env.ADMIN_PASSWORD, role: 'admin' });
  }
  const demoCustomerEmail = process.env.DEMO_CUSTOMER_EMAIL?.trim().toLowerCase();
  if (demoCustomerEmail && process.env.DEMO_CUSTOMER_PASSWORD && !(await User.exists({ email: demoCustomerEmail }))) {
    await User.create({
      name: 'Demo Customer',
      email: demoCustomerEmail,
      phone: process.env.DEMO_CUSTOMER_PHONE || '9876543211',
      password: process.env.DEMO_CUSTOMER_PASSWORD,
      role: 'customer',
    });
  }

  const categoryNames = [
    'Milk Sweets', 'Bengali Sweets', 'Kaju Sweets', 'Dry Fruit Sweets',
    'Traditional Mithai', 'Laddu', 'Namkeen', 'Gift Hampers',
  ];
  const categoryImages = {
    'Milk Sweets': '/images/milk-cake.jpg',
    'Bengali Sweets': '/images/rasgulla.jpg',
    'Kaju Sweets': '/images/kaju-katli.jpg',
    'Dry Fruit Sweets': '/images/dry-fruit-barfi.jpg',
    'Traditional Mithai': '/images/jalebi.jpg',
    Laddu: '/images/motichoor-laddu.jpg',
    Namkeen: '/images/namkeen.jpg',
    'Gift Hampers': '/images/mithai-gift-box.jpg',
  };
  const categories = await Promise.all(categoryNames.map((name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return Category.findOneAndUpdate(
      { slug },
      { $set: { image: categoryImages[name] }, $setOnInsert: { name, slug, description: `Premium ${name} collection` } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
  }));

  const categoryByName = Object.fromEntries(categories.map((category) => [category.name, category._id]));
  const sweets = [
    ['Kaju Katli', 'Kaju Sweets', 420, '/images/kaju-katli.jpg'],
    ['Motichoor Laddu', 'Laddu', 280, '/images/motichoor-laddu.jpg'],
    ['Gulab Jamun', 'Traditional Mithai', 240, '/images/gulab-jamun.jpg'],
    ['Rasgulla', 'Bengali Sweets', 220, '/images/rasgulla.jpg'],
    ['Rasmalai', 'Bengali Sweets', 300, '/images/rasmalai.jpg'],
    ['Soan Papdi', 'Traditional Mithai', 180, '/images/soan-papdi.jpg'],
    ['Milk Cake', 'Milk Sweets', 260, '/images/milk-cake.jpg'],
    ['Peda', 'Milk Sweets', 230, '/images/peda.jpg'],
    ['Besan Laddu', 'Laddu', 250, '/images/besan-laddu.jpg'],
    ['Jalebi', 'Traditional Mithai', 200, '/images/jalebi.jpg'],
    ['Balushahi', 'Traditional Mithai', 210, '/images/balushahi.jpg'],
    ['Dry Fruit Barfi', 'Dry Fruit Sweets', 480, '/images/dry-fruit-barfi.jpg'],
    ['Kaju Roll', 'Kaju Sweets', 460, '/images/kaju-roll.jpg'],
    ['Gajar Halwa', 'Milk Sweets', 280, '/images/gajar-halwa.jpg'],
    ['Coconut Laddu', 'Laddu', 240, '/images/coconut-laddu.jpg'],
    ['Malpua', 'Traditional Mithai', 220, '/images/malpua.jpg'],
    ['Sandesh', 'Bengali Sweets', 260, '/images/sandesh.jpg'],
    ['Modak', 'Traditional Mithai', 260, '/images/modak.jpg'],
    ['Kalakand', 'Milk Sweets', 280, '/images/kalakand.jpg'],
    ['Imarti', 'Traditional Mithai', 220, '/images/imarti.jpg'],
    ['Kheer', 'Milk Sweets', 180, '/images/kheer.jpg'],
    ['Sooji Halwa', 'Traditional Mithai', 180, '/images/sooji-halwa.jpg'],
    ['Jalebi with Rabri', 'Traditional Mithai', 300, '/images/jalebi-rabri.jpg'],
    ['Dhoda Barfi', 'Milk Sweets', 320, '/images/dhoda-barfi.jpg'],
  ];
  await Promise.all(sweets.map(([name, categoryName, price, image], index) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const product = {
      name,
      slug,
      description: `Freshly prepared ${name} made with premium ingredients and authentic tradition.`,
      category: categoryByName[categoryName],
      images: [image],
      ingredients: 'Premium ingredients, pure ghee, nuts and natural flavours',
      weightVariants: [
        { weight: '250 g', price, stock: 20, sku: `RS-${index + 1}-250` },
        { weight: '500 g', price: price * 2 - 30, stock: 18, sku: `RS-${index + 1}-500` },
        { weight: '1 kg', price: price * 4 - 100, stock: 12, sku: `RS-${index + 1}-1000` },
      ],
      featured: index < 8,
      stock: 50,
    };
    const { images, ...productFields } = product;
    return Product.updateOne({ slug }, { $set: { images }, $setOnInsert: productFields }, { upsert: true });
  }));
  console.log('Seed completed: categories, products, and demo users created.');
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
