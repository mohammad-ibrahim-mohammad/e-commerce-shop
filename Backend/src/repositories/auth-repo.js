import pool from "../db/pool.js";

class AuthRepo {
  static async findOne({ email }) {
    const { rows } = await pool.query(
      `
SELECT *
FROM
	users
WHERE
	EMAIL ILIKE $1
      `,
      [email],
    );
    return rows[0];
  }
  static async insert(user) {
    // hass password

    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, phone, password)
      VALUES ($1, $2, $3, $4) RETURNING name, email, phone;
      `,
      [user.name, user.email, user.phone, user.password],
    );

    return rows[0];
  }
}

export default AuthRepo;
