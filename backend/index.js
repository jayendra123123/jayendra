
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Item = require('./models/Item');
const auth = require('./middleware/auth');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// Signup
app.post('/api/signup', async (req, res) => {
  const { username, password } = req.body;
  if (await User.findOne({ username })) return res.status(400).json({ error: 'User exists' });
  const hash = bcrypt.hashSync(password, 8);
  const user = new User({ username, password: hash });
  await user.save();
  res.json({ success: true });
});

// Login
app.post('/api/login', async (req, res) => {
  const { username, password, guestCart } = req.body;
  const user = await User.findOne({ username });
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: 'Invalid credentials' });
  // Merge guest cart
  if (guestCart && Array.isArray(guestCart)) {
    user.cart = Array.from(new Set([...user.cart.map(String), ...guestCart]));
    await user.save();
  }
  const token = jwt.sign({ username, id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

// Get items (with filters)
app.get('/api/items', async (req, res) => {
  const { price, category, search } = req.query;
  let query = {};
  if (price) query.price = { $lte: Number(price) };
  if (category) query.category = category;
  if (search) query.name = { $regex: search, $options: 'i' };
  const items = await Item.find(query);
  res.json(items);
});

// Create item
app.post('/api/items', auth, async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

// Update item
app.put('/api/items/:id', auth, async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.sendStatus(404);
  res.json(item);
});

// Delete item
app.delete('/api/items/:id', auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Get cart
app.get('/api/cart', auth, async (req, res) => {
  const user = await User.findOne({ username: req.user.username }).populate('cart');
  res.json(user.cart || []);
});

// Add to cart
app.post('/api/cart/add', auth, async (req, res) => {
  const { itemId } = req.body;
  const user = await User.findOne({ username: req.user.username });
  if (!user.cart.includes(itemId)) user.cart.push(itemId);
  await user.save();
  res.json({ success: true });
});

// Remove from cart
app.post('/api/cart/remove', auth, async (req, res) => {
  const { itemId } = req.body;
  const user = await User.findOne({ username: req.user.username });
  user.cart = user.cart.filter(id => String(id) !== String(itemId));
  await user.save();
  res.json({ success: true });
});

const PORT = 4000;
app.listen(PORT, () => console.log('Backend running on port', PORT));
