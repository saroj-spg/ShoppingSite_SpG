
import mongoose from "mongoose";
import Order from "../../models/Orders.js";
import Product from "../../models/products.js";
import { generateEsewaFormHTML, verifyEsewaSignature } from "../../utils/esewa.js";
import { initiateKhaltiPayment } from "../../utils/khalti.js";

export const createOrder = async (req, res) => {
  try {
    const { userId, cartItems, addressInfo, paymentMethod, totalAmount } = req.body;

    if (
      !userId ||
      !Array.isArray(cartItems) ||
      cartItems.length === 0 ||
      !addressInfo ||
      !paymentMethod ||
      typeof totalAmount !== "number" ||
      totalAmount <= 0
    ) {
      return res.status(400).json({ success: false, message: "Missing or invalid required fields" });
    }

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ success: false, message: "Product not found" });
      if (product.totalStock < item.quantity)
        return res.status(400).json({ success: false, message: `${product.title} has only ${product.totalStock} left` });
    }

    const method = paymentMethod.toLowerCase();
    const orderStatus = method === "cod" ? "Confirmed" : "Processing";
    const paymentStatus = method === "cod" ? "paid" : "pending";

    const pendingOrder = new Order({
      userId,
      cartItems,
      addressInfo,
      paymentMethod: method,
      totalAmount,
      orderStatus,
      paymentStatus,
    });

    await pendingOrder.save();

    if (method === "cod") {
      for (const item of cartItems) {
        await Product.findByIdAndUpdate(item.productId, { $inc: { totalStock: -item.quantity } });
      }
      return res.status(201).json({ success: true, orderId: pendingOrder._id });
    }

    if (method === "esewa") {
      const formHTML = generateEsewaFormHTML({
        amount: totalAmount,
        orderId: pendingOrder._id.toString(),
        successUrl: `${process.env.SERVER_URL}/api/shop/orders/esewa/success?orderId=${pendingOrder._id}`,
        failureUrl: `${process.env.SERVER_URL}/api/shop/orders/esewa/failure?orderId=${pendingOrder._id}`,
      });
      if (!formHTML) {
        return res.status(500).json({ success: false, message: "Failed to generate eSewa payment form" });
      }
      return res.status(201).json({ success: true, formHTML });
    }

    if (method === "khalti") {
      const paymentUrl = await initiateKhaltiPayment({
        amount: totalAmount * 100,
        purchase_order_id: pendingOrder._id.toString(),
        return_url: `${process.env.SERVER_URL}/api/shop/orders/khalti/success?orderId=${pendingOrder._id}`,
        website_url: process.env.CLIENT_URL,
      });
      if (!paymentUrl) {
        return res.status(500).json({ success: false, message: "Failed to generate Khalti payment URL" });
      }
      return res.status(201).json({ success: true, paymentUrl });
    }

    return res.status(400).json({ success: false, message: "Unsupported payment method" });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ success: false, message: error.message || "Internal server error" });
  }
};

export const esewaSuccess = async (req, res) => {
  try {
    const { orderId, amt, pid, rid } = req.query;

    if (!mongoose.Types.ObjectId.isValid(orderId)) throw new Error("Invalid order ID");

    const order = await Order.findById(orderId);
    if (!order) throw new Error("Order not found");

    const secretKey = process.env.ESEWA_SECRET_KEY;
    const isValid = verifyEsewaSignature(req.query, secretKey);
    if (!isValid) throw new Error("Invalid eSewa signature");

    if (Number(amt) !== order.totalAmount) throw new Error("Mismatch between paid amount and order amount");

    for (const item of order.cartItems) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { totalStock: -item.quantity } });
    }

    order.orderStatus = "Confirmed";
    order.paymentStatus = "paid";
    order.paymentInfo = {
      transactionId: pid || rid,
      paidAt: new Date(),
      statusMessage: "Paid via eSewa",
    };

    await order.save();

    res.redirect(`${process.env.CLIENT_URL}/shop/payment-success?orderId=${order._id}&amount=${order.totalAmount}&method=esewa`);
  } catch (error) {
    console.error("eSewa success error:", error);
    res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
  }
};

export const esewaFailure = (req, res) => {
  res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
};

export const khaltiSuccess = async (req, res) => {
  try {
    const { orderId, pidx, txnId } = req.query;

    if (!mongoose.Types.ObjectId.isValid(orderId)) throw new Error("Invalid order ID");

    const order = await Order.findById(orderId);
    if (!order) throw new Error("Order not found");

    for (const item of order.cartItems) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { totalStock: -item.quantity } });
    }

    order.orderStatus = "Confirmed";
    order.paymentStatus = "paid";
    order.paymentInfo = {
      transactionId: pidx || txnId || orderId,
      paidAt: new Date(),
      statusMessage: "Paid via Khalti",
    };

    await order.save();

    res.redirect(`${process.env.CLIENT_URL}/shop/payment-success?orderId=${order._id}&amount=${order.totalAmount}&method=khalti`);
  } catch (error) {
    console.error("Khalti success error:", error);
    res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
  }
};

export const khaltiFailure = async (req, res) => {
  res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
};

export const getAllOrderByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({ data: orders });
  } catch (error) {
    console.error("Get orders by user error:", error);
    res.status(500).json({ message: "Failed to retrieve orders" });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ data: order });
  } catch (error) {
    console.error("Get order details error:", error);
    res.status(500).json({ message: "Failed to retrieve order details" });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const deleted = await Order.findByIdAndDelete(orderId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, orderId });
  } catch (error) {
    console.error("Delete order error:", error);
    res.status(500).json({ success: false, message: "Failed to delete order" });
  }
};

export const clearOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    await Order.deleteMany({ userId });
    res.json({ success: true, message: "All orders cleared for user" });
  } catch (error) {
    console.error("Clear orders error:", error);
    res.status(500).json({ success: false, message: "Failed to clear orders" });
  }
};
