import express from "express";
import {
  generateEsewaSignature,
  esewaSuccess,
  esewaFailure,
} from "../../controllers/esewa/esewaController.js";

const router = express.Router();


router.post("/signature", generateEsewaSignature);

router.get("/success", esewaSuccess);


router.get("/failure", esewaFailure);

export default router;
