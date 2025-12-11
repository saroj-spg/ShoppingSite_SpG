import express from "express";
import { getAllUsers, deleteUser, updateUser } from "../../controllers/admin/user-controller.js";

const router = express.Router();

router.get("/get", getAllUsers);
router.delete("/delete/:id", deleteUser);
router.put("/update/:id", updateUser);

export default router;
