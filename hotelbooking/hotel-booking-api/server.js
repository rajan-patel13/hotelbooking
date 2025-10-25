const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config(); // Loads variables from .env file

const app = express();
const port = 4000; // The port our API will run on

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Allow the server to accept JSON data

// Create a connection pool to the database
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
}).promise();

// --- API Endpoints ---

// Create an endpoint to get all hotels
app.get('/api/hotels', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM hotels');
    res.json(rows); // Send the hotel data back as JSON
  } catch (error) {
    console.error('Failed to fetch hotels:', error);
    res.status(500).json({ error: 'Database query failed' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`📡 Server is running on http://localhost:${port}`);
});