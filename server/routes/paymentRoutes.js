const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
const axios = require("axios");
const Order = require("../models/order");
const Product = require("../models/product");
const Cart = require("../models/cartModel");

const { authMiddleware } = require("../middleware/authMiddleware");

let shiprocketToken = "";

// 🚚 SHIPROCKET LOGIN
const loginToShiprocket = async () => {

  try {

    const response =
      await axios.post(
        "https://apiv2.shiprocket.in/v1/external/auth/login",
        {
          email:
            process.env.SHIPROCKET_EMAIL,

          password:
            process.env.SHIPROCKET_PASSWORD
        }
      );

    shiprocketToken =
      response.data.token;

    console.log(
      "🚚 Shiprocket Connected"
    );

  } catch (error) {

    console.log(
      "❌ Shiprocket Login Error:",
      error.response?.data || error.message
    );
  }
};
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});
loginToShiprocket();

// ================= CREATE PAYMENT ORDER =================
router.post("/create-order", authMiddleware, async (req, res) => {

  try {

    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({
        message: "Amount is required"
      });
    }

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order =
      await razorpay.orders.create(options);

    res.json(order);

  } catch (error) {

    console.error(
      "❌ CREATE ORDER ERROR:",
      error
    );

    res.status(500).json({
      error: error.message
    });
  }
});


// ================= VERIFY PAYMENT + CREATE ORDER =================
router.post("/verify", authMiddleware, async (req, res) => {

  try {

   const {
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  products,
  shippingAddress
} = req.body;

    // 🔥 VERIFY SIGNATURE
    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(body.toString())
      .digest("hex");

    if (
      expectedSignature !==
      razorpay_signature
    ) {

      return res.status(400).json({
        success: false,
        message:
          "Payment verification failed ❌"
      });
    }

    // 🔥 CREATE ORDER PRODUCTS
    let totalPrice = 0;

    const orderProducts = [];

    for (let item of products) {

      const productData =
  await Product.findById(item.product);

      if (!productData) continue;
      totalPrice +=
        productData.price *
        item.quantity;

      orderProducts.push({

        // 🔥 ORIGINAL PRODUCT
        product: productData._id,

        // 🔥 SELLER
        seller: productData.seller,

        // 🔥 SNAPSHOT
        name: productData.name,

        price: productData.price,

        image: productData.image,

        category: productData.category,

        brand: productData.brand,

        quantity: item.quantity
      });
    }

    if (orderProducts.length === 0) {

      return res.status(400).json({
        success: false,
        message:
          "No valid products found"
      });
    }

    // 🔥 CREATE ORDER
    const order = new Order({

      user: req.user.id,

      products: orderProducts,

      totalPrice,

      // 🔥 PAYMENT INFO
      status: "paid",

      paymentStatus: "success",

      paymentId:
        razorpay_payment_id
    });

    await order.save();
    // 🚚 CREATE SHIPMENT IN SHIPROCKET
    try {

      console.log(
  "🚚 SHIPPING ADDRESS:",
  shippingAddress
);

console.log(
  "📞 PHONE:",
  shippingAddress.phone
);
      const shipmentData = {

        order_id:
          order._id.toString(),

        order_date:
          new Date(),

        pickup_location:
          "home-1",

     billing_customer_name:
  shippingAddress.fullName.split(" ")[0],

billing_last_name:
  shippingAddress.fullName.split(" ")[1] || "User",

billing_address:
  shippingAddress.address,

billing_city:
  shippingAddress.city,

billing_pincode:
  shippingAddress.pincode,

billing_state:
  shippingAddress.state,

billing_country:
  "India",

billing_email:
  "customer@email.com",

billing_phone:
  String(shippingAddress.phone).trim(),

        shipping_is_billing: true,

        order_items:
          orderProducts.map((item) => ({
            name: item.name,

            sku:
              item.product.toString(),

            units:
              item.quantity,

            selling_price:
              item.price
          })),

        payment_method:
          "Prepaid",

        sub_total:
          totalPrice,

        length: 10,
        breadth: 10,
        height: 10,
        weight: 0.5
      };

      const shipmentResponse =
        await axios.post(
          "https://apiv2.shiprocket.in/v1/external/orders/create/adhoc",
          shipmentData,
          {
            headers: {
              Authorization:
                `Bearer ${shiprocketToken}`
            }
          }
        );

      console.log(
        "🚚 Shipment Created:",
        shipmentResponse.data
      );

      // 🔥 SAVE SHIPMENT DATA
      order.shipmentId =
        shipmentResponse.data?.shipment_id;

      order.awbCode =
        shipmentResponse.data?.awb_code;

      order.trackingId =
        shipmentResponse.data?.shipment_id;

      order.courierName =
        shipmentResponse.data?.courier_name;

      // 🚚 GENERATE AWB
      try {

        const shipmentId =
          shipmentResponse.data?.shipment_id;

        if (shipmentId) {

          const awbResponse =
            await axios.post(
              "https://apiv2.shiprocket.in/v1/external/courier/assign/awb",
              {
                shipment_id: shipmentId
              },
              {
                headers: {
                  Authorization:
                    `Bearer ${shiprocketToken}`
                }
              }
            );

          console.log(
            "🚚 AWB RESPONSE:",
            awbResponse.data
          );

          // 🔥 SAVE AWB
          order.awbCode =
            awbResponse.data?.response?.data?.awb_code;

          order.courierName =
            awbResponse.data?.response?.data?.courier_name;

          await order.save();
        }

      } catch (awbError) {

        console.log(
          "❌ AWB ERROR:",
          awbError.response?.data ||
          awbError.message
        );
      }

      await order.save();

    } catch (shipError) {

      console.log(
        "❌ SHIPROCKET ERROR:",
        shipError.response?.data ||
        shipError.message
      );
    }



    // 🔥 CLEAR CART
    const cart =
      await Cart.findOne({
        user: req.user.id
      });

    if (cart) {

      cart.items = [];

      await cart.save();
    }

    // 🔥 RESPONSE
    res.json({
      success: true,
      message:
        "Payment verified & order placed 🎉",

      order
    });

  } catch (error) {

    console.error(
      "❌ VERIFY ERROR:",
      error
    );

    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;