import express from "express";
import { createPaymentIntent } from "../controllers/paymentController.js";
import { protect } from "../middlewares/protect.js";

const router = express.Router();

router.route("/payments/create-intent").post(protect, createPaymentIntent);
export default router;
