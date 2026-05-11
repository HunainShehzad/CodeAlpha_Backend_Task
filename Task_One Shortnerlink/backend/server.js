require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectMongo = require('./config/db');

const app = express();
app.use(cors());              
app.use(express.json());      
connectMongo();
app.use('/', require('./routes/urlRoutes'));

app.get('/', (req, res) => {
    res.send("URL Shortener API is running");
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});