import pool from "../db/pool.js";

class UserRepo {
  static async find() {
    const { rows } = await pool.query(`SELECT * FROM users;`);

    return rows;
  }
  static async findById(id) {
    const { rows } = await pool.query(`SELECT * FROM users WHERE id = $1;`, [
      id,
    ]);
    return rows[0];
  }
  static async insert(name, email, phone, password) {
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, phone, password)
      VALUES ($1, $2, $3, $4) RETURNING *;`,
      [name, email, phone, password],
    );

    return rows[0];
  }

  static async update(id, name, email, phone, avatar, active) {
    const { rows } = await pool.query(
      `
      UPDATE users 
      SET name = $1,
      email = $2,
      phone = $3,
      avatar = $4,
      active = $5,
      updated_at = CURRENT_TIMESTAMP
      WHERE id = $6 RETURNING *;`,
      [name, email, phone, avatar, active, id],
    );

    return rows[0];
  }

  static async delete(id) {
    const { rows } = await pool.query(
      `DELETE FROM users WHERE id = $1 RETURNING *;`,
      [id],
    );

    return rows[0];
  }

  static async updatePassword(id, password) {
    const { rows } = await pool.query(
      `UPDATE users
     SET password = $2,
         password_changed_at = NOW()
     WHERE id = $1
     RETURNING
       id,
       created_at,
       updated_at,
       phone,
       email,
       active,
       avatar,
       name;`,
      [id, password],
    );

    return rows[0];
  }
  static async updateCurrentUser(id, name, email, phone, avatar) {
    const { rows } = await pool.query(
      `
    UPDATE users
    SET name = $1,
        email = $2,
        phone = $3,
        avatar= $4,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = $5
    RETURNING
      id,
      name,
      email,
      phone,
      avatar,
      active,
      created_at,
      updated_at;
    `,
      [name, email, phone, avatar, id],
    );

    return rows[0];
  }
}

export default UserRepo;
