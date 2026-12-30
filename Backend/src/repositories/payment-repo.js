import pool from "../db/pool.js";

class PaymentRepo {
  static async create(payment, client = pool) {
    const {
      order_id,
      provider,
      provider_payment_id,
      amount,
      currency,
      status,
    } = payment;

    const query = `
      INSERT INTO payments (
        order_id,
        provider,
        provider_payment_id,
        amount,
        currency,
        status
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;

    const values = [
      order_id,
      provider,
      provider_payment_id,
      amount,
      currency,
      status,
    ];

    const { rows } = await client.query(query, values);

    return rows[0];
  }
  static async findByProviderPaymentId(
    provider,
    provider_payment_id,
    client = pool,
    lock = false,
  ) {
    const query = `
    SELECT *
    FROM payments
    WHERE provider = $1 AND provider_payment_id = $2
    ${lock ? "FOR UPDATE" : ""};
  `;

    const { rows } = await client.query(query, [provider, provider_payment_id]);

    return rows[0];
  }

  static async updateStatus(id, status, failure_message = null, client = pool) {
    const query = `
    UPDATE payments
    SET
      status = $1,
      failure_message = $2,
      updated_at = NOW()
    WHERE id = $3
    RETURNING *;
  `;

    const { rows } = await client.query(query, [status, failure_message, id]);

    return rows[0];
  }
}

export default PaymentRepo;
