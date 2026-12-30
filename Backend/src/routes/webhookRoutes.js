import express from "express";
import { stripeWebhook } from "../controllers/webhookController.js";

const router = express.Router();

router
  .route("/stripe")
  .post(express.raw({ type: "application/json" }), stripeWebhook);

export default router;
