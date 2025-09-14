import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  cartItems: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
      title: String,
      image: String,
      price: Number,
      quantity: Number,
    },
  ],
  addressInfo: {
    address: String,
    city: String,
    state: String,
    country: String,
    zipCode: String,
    phoneNumber: String,
    email: String,
    notes: String,
  },
  orderStatus: {
    type: String,
    default: "Processing",
    enum: ["Processing", "Confirmed", "Shipped", "Delivered", "Cancelled"],
  },
  paymentMethod: {
    type: String,
    enum: ["esewa", "khalti", "cod"],
    required: true,
  },
  paymentStatus: {
    type: String,
    default: "pending",
    enum: ["pending", "paid", "failed"],
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  orderDate: {
    type: Date,
    default: Date.now,
  },
  orderUpdatedDate: {
    type: Date,
    default: Date.now,
  },
  paymentInfo: {
    transactionId: String,
    payerId: String,
    refId: String,
    paidAt: Date,
    statusMessage: String,
  },
});

export default mongoose.model("Order", OrderSchema);