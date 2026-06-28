const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;

require("dotenv").config();

const app = express();

// ============================================
// 🔥 CLOUDINARY CONFIG
// ============================================
cloudinary.config({
  cloud_name:
    process.env.CLOUDINARY_CLOUD_NAME,

  api_key:
    process.env.CLOUDINARY_API_KEY,

  api_secret:
    process.env.CLOUDINARY_API_SECRET,
});

// ============================================
// 🔍 DEBUG MIDDLEWARE
// ============================================
app.use((req, res, next) => {

  console.log(
    `➡️ ${req.method} ${req.url}`
  );

  next();
});

// ============================================
// 🔥 MIDDLEWARE
// ============================================
app.use(cors());

app.use(express.json({
  limit: "10mb",
}));

app.use(express.urlencoded({
  extended: true,
  limit: "10mb",
}));

// ============================================
// 🔥 CLOUDINARY TEST ROUTE
// ============================================
app.get(
  "/api/cloudinary-test",
  (req, res) => {

    res.json({

      success: true,

      cloud_name:
        process.env.CLOUDINARY_CLOUD_NAME,

      message:
        "Cloudinary connected successfully 🚀",
    });
  }
);

// ============================================
// 🔥 ROUTES
// ============================================
const authRoutes =
  require("./routes/authRoutes");

const productRoutes =
  require("./routes/productRoutes");

const orderRoutes =
  require("./routes/orderRoutes");

const cartRoutes =
  require("./routes/cartRoutes");

const paymentRoutes =
  require("./routes/paymentRoutes");

// ============================================
// 🔥 USE ROUTES
// ============================================
app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/payment", paymentRoutes);

// ============================================
// 🔥 TEST ROUTES
// ============================================
app.get("/", (req, res) => {

  res.send("API is running...");
});

app.get("/test", (req, res) => {

  res.send("TEST OK");
});

// ============================================
// 🔥 DATABASE CONNECT
// ============================================
console.log("MONGO URI =", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI)

  .then(() => {

    console.log(
      "✅ MongoDB Connected"
    );

    console.log(
      "☁️ Cloudinary Ready"
    );
  })

  .catch((err) => {

    console.log(
      "❌ MongoDB Error:",
      err
    );
  });

// ============================================
// 🔥 SERVER
// ============================================
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `🚀 Server running on port ${PORT}`
  );
});