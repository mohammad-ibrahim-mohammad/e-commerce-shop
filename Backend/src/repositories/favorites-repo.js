import pool from "../db/pool.js";

class FavoritesRepo {
  static async find({ userId }) {
    const { rows } = await pool.query(
      `
      SELECT *
      FROM favorites
      WHERE user_id = $1;
    `,
      [userId],
    );

    return rows;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      `
      SELECT *
      FROM favorites
      WHERE id = $1;
      `,
      [id],
    );

    return rows[0];
  }

  static async insert({ userId, productId }) {
    const { rows } = await pool.query(
      `
      INSERT INTO favorites (
        user_id, product_id
      )
      VALUES ($1, $2)
      RETURNING *;
      `,
      [userId, productId],
    );

    return rows[0];
  }

  static async update(id, user_id, product_id) {
    const { rows } = await pool.query(
      `
      UPDATE favorites
      SET
        user_id = $1,
        product_id = $2,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING *;
      `,
      [user_id, product_id, id],
    );

    return rows[0];
  }

  static async delete(id) {
    const { rows } = await pool.query(
      `
      DELETE FROM favorites
      WHERE id = $1
      RETURNING *;
      `,
      [id],
    );

    return rows[0];
  }
  static async likesNumberOnProduct({ productId }) {
    const { rows } = await pool.query(
      `
      SELECT COUNT(*)
      FROM favorites AS f
      WHERE f.product_id = $1;
      `,
      [productId],
    );

    return rows[0];
  }

  static async findUniqueLike({ userId, productId }) {
    const { rows } = await pool.query(
      `
    SELECT *
    FROM favorites AS f
    WHERE f.user_id = $1 AND f.product_id = $2;
    `,
      [userId, productId],
    );

    return rows[0];
  }

  static async findByUserAndProduct(userId, productId) {
    const { rows } = await pool.query(
      `SELECT id FROM favorites
     WHERE user_id = $1 AND product_id = $2`,
      [userId, productId],
    );

    return rows[0];
  }

  static async findLikedProducts({ userId }) {
    const { rows } = await pool.query(
      `
    SELECT p.*
    FROM favorites AS f
    JOIN products AS p ON p.id = f.product_id
    WHERE f.user_id = $1;
    `,
      [userId],
    );

    return rows;
  }
}

export default FavoritesRepo;
