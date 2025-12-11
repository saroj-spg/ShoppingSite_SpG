import crypto from "crypto";
import Order from "../../models/Orders.js";


export const generateEsewaSignature = (req, res) => {
  try {
    const { total_amount, transaction_uuid } = req.body;

    if (!total_amount || !transaction_uuid) {
      console.log("[Esewa] Missing fields for signature generation");
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const merchantCode = process.env.ESEWA_MERCHANT_CODE || "EPAYTEST";
    const secretKey = process.env.ESEWA_SECRET_KEY?.trim();

    const formattedAmount = Number(total_amount).toFixed(2);

    const baseString = `total_amount=${formattedAmount},transaction_uuid=${transaction_uuid},product_code=${merchantCode}`;

    console.log("Generating eSewa signature with base string:", baseString);

    const signature = crypto.createHmac("sha256", secretKey).update(baseString).digest("base64");

    console.log("Generated signature:", signature);

    return res.json({ success: true, signature, merchantCode });
  } catch (err) {
    console.error("[Esewa] Error generating signature:", err);
    return res.status(500).json({ success: false, message: "Failed to generate signature" });
  }
};


export const esewaSuccess = async (req, res) => {
  try {
   
    const { pid, amt, scd, signature } = req.query;

    if (!pid || !amt || !scd || !signature) {
      throw new Error("Missing required query parameters");
    }

    const merchantCode = process.env.ESEWA_MERCHANT_CODE || "EPAYTEST";
    const secretKey = process.env.ESEWA_SECRET_KEY?.trim();
    const formattedAmount = Number(amt).toFixed(2);

  
    const baseString = `total_amount=${formattedAmount},transaction_uuid=${pid},product_code=${merchantCode}`;

   
    const expectedSignature = crypto.createHmac("sha256", secretKey).update(baseString).digest("base64");

    if (signature !== expectedSignature) {
      console.error("[Esewa] Signature mismatch", { received: signature, expected: expectedSignature });
      return res.status(400).send("Invalid signature");
    }

    const order = await Order.findOne({ transactionId: pid });
    if (!order) throw new Error("Order not found");

 
    if (Number(amt).toFixed(2) !== Number(order.totalAmount).toFixed(2)) {
      throw new Error("Amount mismatch");
    }


    order.orderStatus = "Confirmed";
    order.paymentStatus = "paid";
    order.paymentInfo = {
      transactionId: pid,
      paidAt: new Date(),
      statusMessage: "Paid via eSewa",
    };

    await order.save();

    console.log("[Esewa] Payment successful for order:", order._id);

    return res.redirect(
      `${process.env.CLIENT_URL}/shop/payment-success?orderId=${order._id}&amount=${order.totalAmount}&method=esewa`
    );
  } catch (error) {
    console.error("[Esewa] Payment verification error:", error);
    return res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
  }
};


export const esewaFailure = async (req, res) => {
  try {
    const { pid } = req.query;

    const order = await Order.findOne({ transactionId: pid });
    if (order) {
      order.orderStatus = "Failed";
      await order.save();
      console.log("[Esewa] Order marked as Failed:", pid);
    }

    return res.redirect(`${process.env.CLIENT_URL}/shop/payment-failure`);
  } catch (error) {
    console.error("[Esewa] Payment failure handling error:", error);
    return res.status(500).send("Server error during payment failure handling");
  }
};
