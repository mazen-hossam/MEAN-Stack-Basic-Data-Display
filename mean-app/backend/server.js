const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (mydb)
mongoose.connect("mongodb://localhost:27017/mydb")
  .then(() => console.log("✅ Connected to MongoDB (mydb)"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Define schema & model
const ItemSchema = new mongoose.Schema({
  name: String,
});
const Item = mongoose.model('Item', ItemSchema);

// ✅ Seed hardcoded data (only once)
async function seedData() {
  const count = await Item.countDocuments();
  if (count === 0) {
    await Item.insertMany([
      { name: 'Laptop' },
      { name: 'Smartphone' },
      { name: 'Headphones' },
    ]);
    console.log('🌱 Seeded initial data');
  }
}
seedData();

// ✅ API routes
// Get all items
app.get('/api/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// Add new item
app.post('/api/items', async (req, res) => {
  const newItem = new Item({ name: req.body.name });
  await newItem.save();
  res.json(newItem);
});

// Delete item
app.delete('/api/items/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: 'Item deleted' });
});

// ✅ Start server
app.listen(3000, () => console.log('🚀 Backend running on http://localhost:3000'));