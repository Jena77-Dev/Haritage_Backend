const express = require("express");
const app = express();
const cors = require('cors');
// Load environment variables
require('dotenv').config();
const contactRoutes = require('./routes/contact');

// Load environment variables
// const dotenv = require('dotenv');
// dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// app.use(cookieParser());

// Routes
app.use('/api/contact', contactRoutes);

const PORT = 4000;
app.listen(PORT, ()=> console.log(`application running on port ${PORT}`));
