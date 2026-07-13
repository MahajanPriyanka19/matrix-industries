require("dotenv").config();

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Rate Limiter
const contactLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute (testing)
  max: 1,              // only 1 request allowed
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again after 1 minute.",
  },
});

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Matrix Industries API Running 🚀",
  });
});

// ✅ Contact Route (Only once)
app.use(
  "/api/contact",
  contactLimiter,
  require("./routes/contactRoutes")
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});