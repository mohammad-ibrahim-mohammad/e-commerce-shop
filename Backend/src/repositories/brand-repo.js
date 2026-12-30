import pool from "../db/pool.js";

class BrandRepo {
  static async find() {
    const { rows } = await pool.query(`
      SELECT * FROM brands
      ORDER BY id;
    `);

    return rows;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      `
        SELECT * FROM brands
        WHERE id = $1;
      `,
      [id],
    );

    return rows[0];
  }

  static async insert(name, image) {
    const { rows } = await pool.query(
      `
        INSERT INTO brands (name, image)
        VALUES ($1, $2)
        RETURNING *;
      `,
      [name, image],
    );

    return rows[0];
  }

  static async update(id, name, image) {
    const { rows } = await pool.query(
      `
        UPDATE brands
        SET name = $1,
        image = $2,
        updated_at = CURRENT_TIMESTAMP
        WHERE id = $3
        RETURNING *;
      `,
      [name, image, id],
    );

    return rows[0];
  }

  static async delete(id) {
    const { rows } = await pool.query(
      `
        DELETE FROM brands
        WHERE id = $1
        RETURNING *;
      `,
      [id],
    );

    return rows[0];
  }
}

export default BrandRepo;
