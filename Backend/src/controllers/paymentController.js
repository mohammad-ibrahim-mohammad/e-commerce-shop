import OrderRepo from "../repositories/order-repo.js";
import stripe from "../services/stripe.js";
import catchAsync from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import PaymentRepo from "../repositories/payment-repo.js";
import pool from "../db/pool.js";
import { randomUUID } from "crypto";

export const createPaymentIntent = catchAsync(async (req, res, next) => {
  // 1. Find the order
  const { orderId } = req.body;

  const order = await OrderRepo.findById(orderId);

  if (!order) throw new AppError("Order not found!", 404);

  // 2. Verify order ownership
  console.log("Order user_id:", order.user_id);
  console.log("Logged-in user id:", req.user.id);
  if (String(order.user_id) !== String(req.user.id))
    throw new AppError("You are not allowed to pay for this order", 403);

  // 3. Convert dollars to cents
  const amount = Math.round(Number(order.total_price) * 100);

  if (!Number.isSafeInteger(amount) || amount <= 0)
    throw new AppError("Invalid order amount", 400);

  // 4. Create Stripe PaymentIntent
  const paymentIntent = await stripe.paymentIntents.create(
    {
      amount,
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        orderId: String(order.id),
        userId: String(req.user.id),
      },
    },
    {
      idempotencyKey: `payment-${order.id}-${randomUUID()}`,
    },
  );

  // 5. Check if this PaymentIntent is already saved
  const existingPayment = await PaymentRepo.findByProviderPaymentId(
    "stripe",
    paymentIntent.id,
  );

  // 6. Save payment in PostgreSQL
  if (!existingPayment) {
    const client = await pool.getClient();

    try {
      await client.query("BEGIN");

      await PaymentRepo.create(
        {
          order_id: order.id,
          provider: "stripe",
          provider_payment_id: paymentIntent.id,
          amount: order.total_price,
          currency: "usd",
          status: "pending",
        },
        client,
      );

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  // 7. Return client secret
  res.status(200).json({
    status: "success",
    data: {
      clientSecret: paymentIntent.client_secret,
    },
  });
});
