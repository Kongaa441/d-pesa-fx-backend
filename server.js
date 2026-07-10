console.log("================================");
console.log("D-PESA FX BACKEND VERSION 2026-07-04");
console.log("================================");

require("dotenv").config();

const express = require("express");
const cors = require("cors");

// const connectDB = require("./database/db");

const authRoutes = require("./routes/authRoutes");
const derivRoutes = require("./routes/derivRoutes");
const affiliateRoutes = require("./routes/affiliateRoutes");

const app = express();

// =====================================
// Connect Database
// =====================================

// connectDB();

// =====================================
// Middleware
// =====================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================
// Request Logger
// =====================================

app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.originalUrl}`);
  next();
});

// =====================================
// Routes
// =====================================

app.use("/api/auth", authRoutes);
app.use("/api/deriv", derivRoutes);
app.use("/api/affiliate", affiliateRoutes);

// =====================================
// Home
// =====================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    app: "D-Pesa FX Backend",
    version: "2.0.0",
    status: "Running",
  });
});

// =====================================
// Health Check
// =====================================

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
  });
});

// =====================================
// 404
// =====================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// =====================================
// Global Error Handler
// =====================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// =====================================
// Start Server
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("");
  console.log("======================================");
  console.log("🚀 D-Pesa FX Backend Started");
  console.log(`🌍 Server : http://0.0.0.0:${PORT}`);
  console.log(`❤️ Health : http://0.0.0.0:${PORT}/health`);
  console.log(`🔐 OAuth  : http://0.0.0.0:${PORT}/api/deriv/connect`);
  console.log("======================================");
  console.log("");
});