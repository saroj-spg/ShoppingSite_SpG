
import mongoose from "mongoose";
import Product from "../../models/products.js";
import ProductReview from "../../models/Review.js";
import Order from "../../models/Orders.js";

const addProductReview = async (req, res) => {
  try {
    const { productId, userId, username, rating, comment = "" } = req.body;

    if (!productId || !userId || !username || rating == null) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be a number between 1 and 5",
      });
    }

    const productObjId = mongoose.Types.ObjectId.isValid(productId)
      ? mongoose.Types.ObjectId(productId)
      : null;
    const userObjId = mongoose.Types.ObjectId.isValid(userId)
      ? mongoose.Types.ObjectId(userId)
      : null;

    if (!productObjId || !userObjId) {
      return res.status(400).json({
        success: false,
        message: "Invalid productId or userId format",
      });
    }


    const allowedStatuses = [
      "Purchased",
      "Confirmed",
      "Processed",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Completed",
    ];
    const statusRegexArray = allowedStatuses.map((s) => new RegExp(`^${s}$`, "i"));

    const order = await Order.findOne({
      userId: userObjId,
      orderStatus: { $in: statusRegexArray },
      cartItems: { $elemMatch: { productId: productObjId } },
    });

    if (!order) {
      return res.status(400).json({
        success: false,
        message:
          "You can only review products that appear in your orders (statuses: Purchased, Confirmed, Processed, Shipped, Out for Delivery, Delivered, Completed).",
      });
    }

    const existingReview = await ProductReview.findOne({
      productId: productObjId,
      userId: userObjId,
    });
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this product",
      });
    }

    const newReview = new ProductReview({
      productId: productObjId,
      userId: userObjId,
      username,
      rating,
      comment,
    });

    await newReview.save();

    const product = await Product.findById(productObjId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const newTotalReviews = (product.totalReviews || 0) + 1;
    const currentTotalRating =
      (product.totalRating || 0) * (product.totalReviews || 0);
    const newAverageRating = parseFloat(
      ((currentTotalRating + rating) / newTotalReviews).toFixed(1)
    );

    product.totalReviews = newTotalReviews;
    product.totalRating = newAverageRating;

    await product.save();

    res.status(201).json({
      success: true,
      message: "Review added successfully",
      data: newReview,
    });
  } catch (error) {
    console.error("Add Review Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const productObjId = mongoose.Types.ObjectId.isValid(productId)
      ? mongoose.Types.ObjectId(productId)
      : null;
    if (!productObjId) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    const reviews = await ProductReview.find({ productId: productObjId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export { addProductReview, getProductReviews };
