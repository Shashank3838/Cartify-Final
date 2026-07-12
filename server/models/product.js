const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

  // 🔥 PRODUCT NAME
  name: {
    type: String,
    required: true,
    trim: true
  },
// 🔥 MRP
mrp: {
  type: Number,
  required: true
},
  // 🔥 PRICE
  price: {
    type: Number,
    required: true
  },

  // 🔥 DESCRIPTION
  description: {
    type: String,
    default: ""
  },

  // 🔥 CATEGORY
category: {
  type: String,
  required: true,
  trim: true,
  default: "Other"
},
// 🔥 SKU
sku: {
  type: String,
  default: "",
  trim: true
},

// 🔥 PRODUCT NUMBER
productNumber: {
  type: String,
  default: "",
  trim: true
},

// 🔥 SERIAL NUMBER
serialNumber: {
  type: String,
  default: "",
  trim: true
},
  // 🔥 SELLER REFERENCE
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // 🔥 PRODUCT IMAGE
  image: {
    type: String,
    default: ""
  },

  // 🔥 VARIANTS / SPECIFICATIONS
variants: {
  type: [
    {
      name: {
        type: String,
        trim: true
      },
      value: {
        type: String,
        trim: true
      }
    }
  ],
  default: []
},

  // 🔥 PRODUCT STATUS
  status: {
    type: String,

    enum: [
      "pending",
      "approved",
      "rejected"
    ],

    default: "pending"
  },

  // 🔥 FEATURED PRODUCT
  featured: {
    type: Boolean,
    default: false
  },

  // 🔥 RATINGS
  rating: {
    type: Number,
    default: 0
  },

  // 🔥 TOTAL REVIEWS
  totalReviews: {
    type: Number,
    default: 0
  },

  // 🔥 TOTAL SALES
  totalSales: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);