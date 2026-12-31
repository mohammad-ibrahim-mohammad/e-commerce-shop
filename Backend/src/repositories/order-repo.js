import pool from "../db/pool.js";
const orderItemObject = `
  'id', oi.id,
  'product_id', p.id,
  'quantity', oi.quantity,
  'unit_price', oi.unit_price,
  'name', p.name,
  'description', p.description,
  'images', p.images,
  'sku', p.sku
`;
class OrderRepo {
  static async find({ user_id }) {
    const { rows } = await pool.query(
      `
    SELECT
    o.*,
    COALESCE(SUM(oi.quantity), 0) AS items_count

    FROM orders o
    LEFT JOIN order_items oi
        ON oi.order_id = o.id

    WHERE o.user_id = $1
    GROUP BY o.id
    ORDER BY o.created_at DESC;
      `,
      [user_id],
    );

    return rows;
  }

  static async findById(id) {
    const query = `
    SELECT o.*, COALESCE (
    JSON_AGG(JSON_BUILD_OBJECT(${orderItemObject})) FILTER (WHERE oi.id IS NOT NULL), '[]'::JSON
    ) AS order_items
    FROM orders o
    LEFT JOIN order_items AS oi ON o.id = oi.order_id
    LEFT JOIN products AS p ON p.id = oi.product_id
    WHERE o.id = $1
    GROUP BY o.id;
    `;
    const values = [id];
    const { rows } = await pool.query(query, values);

    return rows[0];
  }
  static async insert(data, client = pool) {
    const {
      user_id,
      shipping_name,
      shipping_email,
      shipping_phone,
      shipping_address,
      total_price,
    } = data;

    const { rows } = await client.query(
      `
      INSERT INTO orders (
        user_id,
        shipping_name,
        shipping_email,
        shipping_phone,
        shipping_address,
        total_price
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
      `,
      [
        user_id,
        shipping_name,
        shipping_email,
        shipping_phone,
        shipping_address,
        total_price,
      ],
    );

    return rows[0];
  }
  static async update({ orderId, total_price }, client = pool) {
    const { rows } = await client.query(
      `
    UPDATE orders
    SET total_price = $1
    WHERE id = $2
    RETURNING *;
    `,
      [total_price, orderId],
    );

    return rows[0];
  }

  static async updateStatus(orderId, status, client = pool) {
    const { rows } = await client.query(
      `
    UPDATE orders
    SET
      status = $1,
      updated_at = NOW()
    WHERE id = $2
    RETURNING *;
    `,
      [status, orderId],
    );

    return rows[0];
  }
}

export default OrderRepo;

/*
static async find({ user_id }) {
    const { rows } = await pool.query(
      `
    SELECT
    o.*,

    COALESCE(
        JSON_AGG(JSON_BUILD_OBJECT(${orderItemObject})) FILTER (WHERE oi.id IS NOT NULL),
        '[]'::JSON
    ) AS order_items

FROM orders o

LEFT JOIN order_items oi
    ON oi.order_id = o.id

LEFT JOIN products p
    ON oi.product_id = p.id

WHERE o.user_id = $1

GROUP BY o.id

ORDER BY o.created_at DESC;
      `,
      [user_id],
    );

    return rows;
  }
*/
