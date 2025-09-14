import express from "express";
import {
  createOrder,
  esewaSuccess,
  esewaFailure,
  khaltiSuccess,
  khaltiFailure,
 
  getAllOrderByUser,
  getOrderDetails,
  deleteOrder,
  clearOrdersByUser
} from "../../controllers/shop/order-controller.js";

const router = express.Router();

router.post("/create", createOrder);

router.get("/list/:userId", getAllOrderByUser);
router.get("/details/:orderId", getOrderDetails);

router.get("/esewa/success", esewaSuccess);
router.get("/esewa/failure", esewaFailure);
router.get("/khalti/success", khaltiSuccess);
router.get("/khalti/failure", khaltiFailure);


router.delete("/:orderId", deleteOrder);
router.delete("/clear/:userId", clearOrdersByUser);

export default router;
