
require("dotenv").config();

const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");

const connectDB = require("./config/db");
const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add product - seller
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, description, image } = req.body;

    const product = await Product.create({
      name,
      price,
      description,
      image
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Edit product - seller
app.put("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Create Razorpay order
app.post("/api/create-order", async (req, res) => {
  try {
    const { customerName, customerEmail, items } = req.body;

    if (!customerName || !customerEmail || !items?.length) {
      return res.status(400).json({
        message: "Customer details and cart are required"
      });
    }

    let totalAmount = 0;
    const orderProducts = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          message: "Product not found"
        });
      }

      const quantity = Math.max(1, Number(item.quantity) || 1);

      totalAmount += product.price * quantity;

      orderProducts.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity
      });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(totalAmount * 100),
      currency: "INR",
      receipt: "receipt_" + Date.now()
    });

    const order = await Order.create({
      customerName,
      customerEmail,
      products: orderProducts,
      totalAmount,
      razorpayOrderId: razorpayOrder.id,
      status: "Pending"
    });

    res.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      databaseOrderId: order._id,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Verify payment
app.post("/api/verify-payment", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    const signatureBuffer = Buffer.from(expectedSignature);
    const receivedBuffer = Buffer.from(razorpay_signature || "");

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        message: "Payment verification failed"
      });
    }

    const order = await Order.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        status: "Paid"
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      success: true,
      message: "Payment successful"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Successful orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find({
      status: "Paid"
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
