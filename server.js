require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors({
  origin: ['https://crypto-front.netlify.app', 'http://localhost:3000']
}));
app.use(express.json());

// Routes (ALL mounted BEFORE listen)
const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);

const cryptoRoutes = require("./routes/cryptoRoutes");
app.use("/api", cryptoRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});