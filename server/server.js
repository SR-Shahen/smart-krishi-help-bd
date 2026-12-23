
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Smart Krishi Help BD Backend is Running!");
});

// API test route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend API is working successfully!",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
