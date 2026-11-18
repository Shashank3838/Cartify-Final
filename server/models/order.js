const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  // 🔥 CUSTOMER
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // 🔥 ORDER PRODUCTS
  products: [
    {
      // ORIGINAL PRODUCT
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },

      // 🔥 SELLER REFERENCE
      seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      // 🔥 PRODUCT SNAPSHOT
      name: String,

      price: Number,

      image: String,

      category: String,

      brand: String,

      quantity: {
        type: Number,
        default: 1
      }
    }
  ],

  // 🔥 TOTAL PRICE
  totalPrice: {
    type: Number,
    required: true
  },

  // 🔥 SHIPPING ADDRESS
  shippingAddress: {

    fullName: String,

    phone: String,

    address: String,

    city: String,

    state: String,

    pincode: String
  },

  // 🔥 ORDER STATUS
  status: {
    type: String,

    enum: [
      "pending",
      "paid",
      "processing",
      "shipped",
      "out_for_delivery",
      "delivered",
      "cancelled",
      "return_requested",
      "refunded"
    ],

    default: "pending"
  },

  // 🔥 PAYMENT STATUS
  paymentStatus: {
    type: String,

    enum: [
      "pending",
      "success",
      "failed",
      "refunded"
    ],

    default: "pending"
  },

  // 🔥 PAYMENT ID
  paymentId: {
    type: String
  },

  // 🔥 SHIPROCKET READY
  trackingId: String,

shipmentId: String,

awbCode: String,

trackingUrl: String,

courierName: String,

estimatedDelivery: Date,

deliveredAt: Date

}, { timestamps: true });

module.exports =
  mongoose.models.Order ||
  mongoose.model("Order", orderSchema);