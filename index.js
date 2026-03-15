const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware to allow your frontend and backend to talk safely
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas (Replace with your actual string and password)
mongoose.connect('mongodb://Harry:harry123@ac-5k75x2t-shard-00-00.djrwknw.mongodb.net:27017,ac-5k75x2t-shard-00-01.djrwknw.mongodb.net:27017,ac-5k75x2t-shard-00-02.djrwknw.mongodb.net:27017/?ssl=true&replicaSet=atlas-11y7k2-shard-0&authSource=admin&appName=Cluster0')
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('Connection error:', err));

// 2. Database Blueprint (Schema & Model)
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String
});

const Message = mongoose.model('Message', contactSchema);

// 3. GET Route (The test message for your frontend banner)
app.get('/api/message', (req, res) => {
    res.json({ message: "YOOOOOHELLO FROM YOUR MongoDB Atlas Backend!" });
});

// 4. POST Route (Receives data from your Contact form)
app.post('/api/contact', async (req, res) => {
    try {
        const newMessage = new Message(req.body);
        await newMessage.save();
        res.json({ success: true, text: "Message saved successfully!" });
    } catch (error) {
        console.log("DATABASE ERROR:", error);
        res.status(500).json({ success: false, text: "Failed to save message." });
    }
});

// Start the server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});