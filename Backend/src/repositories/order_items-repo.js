import pool from "../db/pool.js";

class OrderItemsRepo {
  static async insert(data, client = pool) {
    const { product_id, order_id, quantity, unit_price } = data;

    const { rows } = await client.query(
      `
      INSERT INTO order_items (
        product_id,
        order_id,
        quantity,
        unit_price
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *;
      `,
      [product_id, order_id, quantity, unit_price],
    );

    return rows[0];
  }
  static async findByOrderId(orderId, client = pool) {
    const { rows } = await client.query(
      `
    SELECT product_id, quantity
    FROM order_items
    WHERE order_id = $1;
    `,
      [orderId],
    );

    return rows;
  }
}

export default OrderItemsRepo;
