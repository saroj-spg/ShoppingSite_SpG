// import Product from "../../models/products.js";
// import ProductReview from "../../models/Review.js";
// import Order from "../../models/Orders.js";


// const addProductReview = async (req, res) => {
//   try {
//     const { productId, userId, username, rating, comment = "" } = req.body;


//     if (!productId || !userId || !username || rating == null) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//       });
//     }

//     if (typeof rating !== "number" || rating < 1 || rating > 5) {
//       return res.status(400).json({
//         success: false,
//         message: "Rating must be a number between 1 and 5",
//       });
//     }


//     const order = await Order.findOne({
//       userId,
//       "items.productId": productId,
//       status: "delivered",
//     });

//     if (!order) {
//       return res.status(400).json({
//         success: false,
//         message: "You can only review products you have purchased and received",
//       });
//     }

  
//     const existingReview = await ProductReview.findOne({ productId, userId });
//     if (existingReview) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already reviewed this product",
//       });
//     }

  
//     const newReview = new ProductReview({
//       productId,
//       userId,
//       username,
//       rating,
//       comment,
//     });

//     await newReview.save();

//     const product = await Product.findById(productId);

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }

//     const newTotalReviews = (product.totalReviews || 0) + 1;
//     const currentTotalRating = (product.totalRating || 0) * (product.totalReviews || 0);
//     const newAverageRating = parseFloat(
//       ((currentTotalRating + rating) / newTotalReviews).toFixed(1)
//     );

//     product.totalReviews = newTotalReviews;
//     product.totalRating = newAverageRating;

//     await product.save();

//     res.status(201).json({
//       success: true,
//       message: "Review added successfully",
//       data: newReview,
//     });
//   } catch (error) {
//     console.error("Add Review Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };


// const getProductReviews = async (req, res) => {
//   try {
//     const { productId } = req.params;

//     if (!productId) {
//       return res.status(400).json({
//         success: false,
//         message: "Product ID is required",
//       });
//     }

//     const reviews = await ProductReview.find({ productId }).sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: reviews,
//     });
//   } catch (error) {
//     console.error("Fetch Reviews Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };

// export { addProductReview, getProductReviews };
import mongoose from "mongoose";
import Product from "../../models/products.js";
import ProductReview from "../../models/Review.js";
import Order from "../../models/Orders.js";

const addProductReview = async (req, res) => {
  try {
    const { productId, userId, username, rating, comment = "" } = req.body;

    // Validate required fields
    if (!productId || !userId || !username || rating == null) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Validate rating value
    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be a number between 1 and 5",
      });
    }

    // Validate ObjectId format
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

    // Check if user has a delivered order containing this product
    const order = await Order.findOne({
      userId: userObjId,
      orderStatus: "Delivered", // Match your enum exactly
      cartItems: { $elemMatch: { productId: productObjId } },
    });

    if (!order) {
      return res.status(400).json({
        success: false,
        message: "You can only review products you have purchased and received",
      });
    }

    // Check if user already reviewed this product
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

    // Create and save new review
    const newReview = new ProductReview({
      productId: productObjId,
      userId: userObjId,
      username,
      rating,
      comment,
    });

    await newReview.save();

    // Update product's totalReviews and average rating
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
