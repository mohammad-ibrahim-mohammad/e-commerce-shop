/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.sql(`
     CREATE TABLE orders (
    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id)
        ON DELETE SET NULL,

    shipping_name VARCHAR(100) NOT NULL,
    shipping_phone VARCHAR(40) NOT NULL,
    shipping_address VARCHAR(240) NOT NULL,

    total_price NUMERIC(10, 2) NOT NULL,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`DROP TABLE orders;`);
};
