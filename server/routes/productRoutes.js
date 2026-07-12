const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const {
  authMiddleware,
  isAdmin,
} = require("../middleware/authMiddleware");

const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const {
  CloudinaryStorage,
} = require("multer-storage-cloudinary");

// ================= CLOUDINARY CONFIG =================
cloudinary.config({
  cloud_name:
    process.env.CLOUDINARY_CLOUD_NAME,

  api_key:
    process.env.CLOUDINARY_API_KEY,

  api_secret:
    process.env.CLOUDINARY_API_SECRET,
});

// ================= MULTER STORAGE =================
const storage = new CloudinaryStorage({
  cloudinary,

  params: async (req, file) => ({
  folder: "cartify-products",

  resource_type: "image",
}),
});

const upload = multer({

  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

});



// ================= CREATE PRODUCT =================
router.post(
  "/",
  authMiddleware,
  upload.single("image"),

  async (req, res) => {

  

    try {

    const {
  name,
  mrp,
  price,
  description,
  category,
  sku,
  productNumber,
  serialNumber,
  variants,
} = req.body;

console.log("BODY:", req.body);
console.log("FILE:", req.file);

let imageUrl = "";

if (req.file) {

  console.log("FULL FILE:", req.file);

  imageUrl =
    req.file.path ||
    req.file.secure_url ||
    "";

  console.log(
    "✅ CLOUDINARY IMAGE:",
    imageUrl
  );

} else if (req.body.imageUrl) {

  imageUrl = req.body.imageUrl;

  console.log(
    "✅ UNSPLASH IMAGE:",
    imageUrl
  );

} else {

  console.log(
    "❌ NO IMAGE RECEIVED"
  );
}
      const product = new Product({
  name,
  mrp,
  price,
  description,
  category,
  sku,
  productNumber,
  serialNumber,

  variants: variants
    ? JSON.parse(variants)
    : [],

  seller: req.user.id,

  status: "pending",

  image: imageUrl,
});

      await product.save();

     res.status(201).json({
  success: true,
  product,
});

    } catch (error) {

     console.log(
  "❌ CREATE PRODUCT BACKEND ERROR:"
);

console.log(
  JSON.stringify(
    error,
    null,
    2
  )
);

res.status(500).json({

  message: error.message,

  stack: error.stack,

});
    }
  }
);

// ================= GET APPROVED PRODUCTS =================
router.get("/", async (req, res) => {

  try {

    const products =
      await Product.find({
        status: "approved",
      });

    res.json(products);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });
  }
});

// ================= GET MY PRODUCTS =================
router.get(
  "/my-products",
  authMiddleware,

  async (req, res) => {

    try {

      const products =
  await Product.find({
    seller: req.user.id,
  }).populate(
    "seller",
    "name email role"
  );

      res.json(products);

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= DELETE PRODUCT =================
router.delete(
  "/:id",
  authMiddleware,

  async (req, res) => {

    try {

      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {

        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      if (
        product.seller.toString() !==
        req.user.id
      ) {

        return res.status(401).json({
          message: "Not authorized",
        });
      }

      await product.deleteOne();

      res.json({
        message:
          "Product deleted successfully",
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= UPDATE PRODUCT =================
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),

  async (req, res) => {

    try {

  const {
  name,
  mrp,
  price,
  description,
  category,
  sku,
  productNumber,
  serialNumber,
  variants,
  removeImage,
} = req.body;

      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {

        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      if (
        product.seller.toString() !==
        req.user.id
      ) {

        return res.status(401).json({
          message: "Not authorized",
        });
      }

      product.name =
  name || product.name;

product.mrp =
  mrp || product.mrp;

product.price =
  price || product.price;

product.description =
  description || product.description;

product.category =
  category || product.category;

product.sku =
  sku || product.sku;

product.productNumber =
  productNumber || product.productNumber;

product.serialNumber =
  serialNumber || product.serialNumber;

if (variants) {
  product.variants = JSON.parse(variants);
}

    if (removeImage === "true") {

  product.image = "";

}

if (req.file) {

  product.image = req.file.path;

}

      product.status = "pending";

      const updatedProduct =
        await product.save();

      res.json(updatedProduct);

    } catch (error) {

      console.log(
        "❌ UPDATE PRODUCT ERROR:",
        error
      );

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= ADMIN GET ALL =================
router.get(
  "/admin",
  authMiddleware,
  isAdmin,

  async (req, res) => {

    try {

      const products =
  await Product.find()
    .populate(
      "seller",
      "name email role"
    );

      res.json(products);

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= ADMIN APPROVE =================
router.put(
  "/:id/approve",
  authMiddleware,
  isAdmin,

  async (req, res) => {

    try {

      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {

        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      if (
        product.status ===
        "approved"
      ) {

        return res.json({
          message:
            "Already approved",
        });
      }

      product.status = "approved";

      await product.save();

      res.json({
        message:
          "Product approved ✅",

        product,
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= ADMIN REJECT =================
router.put(
  "/:id/reject",
  authMiddleware,
  isAdmin,

  async (req, res) => {

    try {

      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {

        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      if (
        product.status ===
        "rejected"
      ) {

        return res.json({
          message:
            "Already rejected",
        });
      }

      product.status = "rejected";

      await product.save();

      res.json({
        message:
          "Product rejected ❌",

        product,
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

// ================= GET SINGLE PRODUCT =================
router.get("/:id", async (req, res) => {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {

      return res.status(404).json({
        message:
          "Product not found",
      });
    }

    res.json(product);

  } catch (error) {

    console.error(
      "❌ GET SINGLE PRODUCT ERROR:",
      error
    );

    res.status(500).json({
      error: error.message,
    });
  }
});
router.use((err, req, res, next) => {

  console.log(
    "❌ MULTER/CLOUDINARY ERROR:"
  );

  console.log(err);

  res.status(500).json({

    message: err.message,

  });

});

module.exports = router;