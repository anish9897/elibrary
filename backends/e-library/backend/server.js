const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/elibrary")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err))
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB Error:", err));

// Routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/api/books", bookRoutes);

// Serve uploaded PDF files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Test route (optional)
app.get("/", (req, res) => {
  res.send("E-Library Backend Running");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});