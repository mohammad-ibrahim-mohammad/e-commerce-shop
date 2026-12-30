import pool from "../db/pool.js";
import OrderRepo from "../repositories/order-repo.js";
import OrderItemsRepo from "../repositories/order_items-repo.js";
import ProductRepo from "../repositories/product-repo.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/asyncHandler.js";

export const createOrder = catchAsync(async (req, res, next) => {
  const client = await pool.getClient();

  try {
    await client.query(`BEGIN;`);

    const { products, name, email, phone, address } = req.body;

    const order = await OrderRepo.insert(
      {
        user_id: req.user.id,
        shipping_name: name,
        shipping_email: email,
        shipping_phone: phone,
        shipping_address: address,
        total_price: 0,
      },
      client,
    );

    let total_price = 0;

    for (const productItem of products) {
      const product = await ProductRepo.findById(productItem.id, client);

      const discount = Number(product.discount_price || 0);

      const unitPrice = Number(product.regular_price) - discount;

      total_price += Number(productItem.quantity) * unitPrice;

      await OrderItemsRepo.insert(
        {
          product_id: productItem.id,
          order_id: order.id,
          quantity: productItem.quantity,
          unit_price: unitPrice,
        },
        client,
      );
    }

    const finalOrder = await OrderRepo.update(
      {
        orderId: order.id,
        total_price,
      },
      client,
    );

    await client.query(`COMMIT;`);

    res.status(201).json({
      status: "success",
      data: { order: finalOrder },
    });
  } catch (err) {
    await client.query(`ROLLBACK;`);
    next(err);
  } finally {
    await client.end();
  }
});

export const getCurrentUserOrders = catchAsync(async (req, res, next) => {
  const orders = await OrderRepo.find({ user_id: req.user.id });

  res.status(200).json({
    status: "success",
    data: { orders },
  });
});

export const getOrder = catchAsync(async (req, res, next) => {
  const { orderId } = req.params;

  const order = await OrderRepo.findById(orderId);

  if (!order) throw new AppError("Oder not found!", 404);

  res.status(200).json({
    status: "success",
    data: { order },
  });
});
