import stripe from "../services/stripe.js";
import pool from "../db/pool.js";

import PaymentRepo from "../repositories/payment-repo.js";
import OrderRepo from "../repositories/order-repo.js";
import OrderItemsRepo from "../repositories/order_items-repo.js";
import ProductRepo from "../repositories/product-repo.js";

export const stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];

  let event;

  // 1. Verify that the event really came from Stripe
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // 2. Handle the event
  try {
    console.log("Stripe event received:", event.type);

    switch (event.type) {
      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object;

        const client = await pool.getClient();

        try {
          await client.query("BEGIN");

          // 1. Find and lock the payment record
          const payment = await PaymentRepo.findByProviderPaymentId(
            "stripe",
            paymentIntent.id,
            client,
            true,
          );

          if (!payment) {
            await client.query("ROLLBACK");
            console.warn("Payment not found:", paymentIntent.id);
            break;
          }

          // 2. Prevent processing the same payment twice
          if (payment.status === "succeeded") {
            await client.query("COMMIT");
            console.log("Payment already processed:", payment.id);
            break;
          }

          // 3. Get order items
          const orderItems = await OrderItemsRepo.findByOrderId(
            payment.order_id,
            client,
          );

          // 4. Decrease stock for each product
          for (const item of orderItems) {
            await ProductRepo.updateStock(
              {
                id: item.product_id,
                quantity: item.quantity,
              },
              client,
            );
          }

          // 5. Update payment status
          await PaymentRepo.updateStatus(payment.id, "succeeded", null, client);

          // 6. Update order status
          await OrderRepo.updateStatus(payment.order_id, "paid", client);

          await client.query("COMMIT");

          console.log("Payment and order updated successfully:", payment.id);
        } catch (err) {
          await client.query("ROLLBACK");
          throw err;
        } finally {
          client.release();
        }

        break;
      }

      default:
        console.log("Unhandled event:", event.type);
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    console.error("Webhook processing error:", err);
    return res.status(500).json({ error: "Webhook processing failed" });
  }
};
