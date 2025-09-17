const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = "your_secret_key";

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb+srv://sanjayramec22:bQyqlKj4Tka9mjRl@cluster0.cpjmt.mongodb.net/mini_project', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB Atlas"))
.catch(err => console.error("MongoDB connection error:", err));

// Define Schemas & Models
const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: String // 'admin' or 'user'
});

const User = mongoose.model('User', UserSchema);

const ItemSchema = new mongoose.Schema({
    itemName: String,
    quantity: Number,
    price: Number,
    date: String
});

// Static method to decrement quantity
ItemSchema.statics.decrementQuantity = async function(itemId, quantityToDecrement) {
    try {
        const item = await this.findById(itemId);

        if (!item) {
            throw new Error('Item not found');
        }

        if (item.quantity < quantityToDecrement) {
            throw new Error('Insufficient stock');
        }

        item.quantity -= quantityToDecrement; // Decrement the quantity
        await item.save();

        return item; // Return the updated item
    } catch (error) {
        throw error;
    }
};

const Item = mongoose.model('AvailableStock', ItemSchema);

const SoldItemSchema = new mongoose.Schema({
    itemName: String,
    quantity: Number,
    price: Number,
    dateSold: { type: Date, default: Date.now }
});

const SoldItem = mongoose.model('SoldItem', SoldItemSchema);

// Authentication Routes
app.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword, role });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id, role: user.role }, SECRET_KEY, { expiresIn: "1h" });
        res.json({ token, role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Test Route (Check if server is running)
app.get('/', (req, res) => {
    res.send("Server is running...");
});

// Add Item to Database (POST request)
app.post('/items', async (req, res) => {
    try {
        const { itemName, quantity, price, date } = req.body;
        const newItem = new Item({ itemName, quantity, price, date });
        await newItem.save();
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Items (GET request)
app.get('/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add Sold Item to Database (POST request)
app.post('/solditems', async (req, res) => {
    try {
        const { itemName, quantity, price } = req.body;
        const newSoldItem = new SoldItem({ itemName, quantity, price });
        await newSoldItem.save();
        res.status(201).json(newSoldItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Sold Items (GET request)
app.get('/solditems', async (req, res) => {
    try {
        const soldItems = await SoldItem.find();
        res.status(200).json(soldItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Decrement AvailableStock Quantity (PUT request)
app.put('/items/:id/decrement', async (req, res) => {
    try {
        console.log('Request body:', req.body);
        console.log('Item ID:', req.params.id);

        const { quantityToDecrement } = req.body;
        const updatedItem = await Item.decrementQuantity(req.params.id, quantityToDecrement);

        console.log('Updated item:', updatedItem);
        res.status(200).json(updatedItem);
    } catch (error) {
        console.error('Error in decrement route:', error.message);
        res.status(500).json({ message: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
