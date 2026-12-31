import pool from "../db/pool.js";
import AppError from "../utils/AppError.js";

class ProductRepo {
  static async find({ category_id, sort = "created_at", page, limit }) {
    let values = [];
    let categoryFilter = "";
    let sortBy = "";
    let pagenation = "";

    // Filter
    if (category_id) {
      values.push(category_id);
      categoryFilter = ` WHERE category_id = $${values.indexOf(category_id) + 1}`;
    }

    // Sort
    const allowedSortColumns = ["created_at", "regular_price", "name"];
    const isDescending = sort.startsWith("-");

    const column = isDescending ? sort.slice(1) : sort;

    if (!allowedSortColumns.includes(column))
      throw new Error("Invalid sort input!");

    const direction = isDescending ? "DESC" : "ASC";

    sortBy = ` ORDER BY ${column} ${direction}`;

    // Pagination
    if (page > 0 && limit > 0) {
      const offset = (page - 1) * limit;
      values.push(limit);
      const limitIndex = values.length;

      values.push(offset);
      const offsetIndex = values.length;

      pagenation = ` LIMIT $${limitIndex} OFFSET $${offsetIndex}`;
    }

    const { rows } = await pool.query(
      `
    SELECT *
    FROM products
    ${categoryFilter}
    ${sortBy}
    ${pagenation};
    `,
      values,
    );

    return rows;
  }

  static async findById(id, client = pool) {
    const { rows } = await client.query(
      `
      SELECT *
      FROM products
      WHERE id = $1;
      `,
      [id],
    );

    return rows[0];
  }

  static async insert(
    sku,
    name,
    description,
    product_status_id,
    regular_price,
    discount_price,
    quantity,
    taxable,
  ) {
    const { rows } = await pool.query(
      `
      INSERT INTO products (
        sku,
        name,
        description,
        product_status_id,
        regular_price,
        discount_price,
        quantity,
        taxable
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
      `,
      [
        sku,
        name,
        description,
        product_status_id,
        regular_price,
        discount_price,
        quantity,
        taxable,
      ],
    );

    return rows[0];
  }

  static async update(
    id,
    sku,
    name,
    description,
    product_status_id,
    regular_price,
    discount_price,
    quantity,
    taxable,
    images,
  ) {
    const { rows } = await pool.query(
      `
      UPDATE products
      SET
        sku = $1,
        name = $2,
        description = $3,
        product_status_id = $4,
        regular_price = $5,
        discount_price = $6,
        quantity = $7,
        taxable = $8,
        images = $9,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $10
      RETURNING *;
      `,
      [
        sku,
        name,
        description,
        product_status_id,
        regular_price,
        discount_price,
        quantity,
        taxable,
        images,
        id,
      ],
    );

    return rows[0];
  }

  static async delete(id) {
    const { rows } = await pool.query(
      `
      DELETE FROM products
      WHERE id = $1
      RETURNING *;
      `,
      [id],
    );

    return rows[0];
  }

  static async findByCategory(categoryId) {
    const { rows } = await pool.query(
      `
    SELECT *
    FROM products
    WHERE category_id = $1;
    `,
      [categoryId],
    );

    return rows;
  }

  static async countProductsAddedThisMonth() {
    const { rows } = await pool.query(`
     SELECT COUNT(*) AS products_added
     FROM products
     WHERE created_at >= DATE_TRUNC('month', CURRENT_DATE)
     AND created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month';
  `);

    return Number(rows[0].products_added);
  }

  static async updateStock({ id, quantity }, client = pool) {
    const { rows, rowCount } = await client.query(
      `
    UPDATE products
    SET quantity = quantity - $2
    WHERE id = $1
    AND quantity >= $2
    RETURNING *;
    `,
      [id, quantity],
    );

    if (rowCount === 0) {
      throw new AppError("Insufficient stock or product not found", 400);
    }

    return rows[0];
  }

  static async productsLength() {
    const { rows } = await pool.query(`
      SELECT COUNT(*) 
      FROM products;
      `);

    return rows[0];
  }
}

export default ProductRepo;

/*
static async find(
    sortBy,
    direction,
    limit,
    categories,
    brands,
    category_id = "",
  ) {
    const fields = sortBy.split(",").map((field) => field.trim());

    const { rows: tableRows } = await pool.query(`
    SELECT column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'products';
  `);

    const allowedFields = new Set(
      tableRows.map((column) => column.column_name),
    );

    for (const field of fields) {
      if (!allowedFields.has(field)) {
        throw new Error(`Invalid sort field: ${field}`);
      }
    }

    const conditions = [];
    const values = [];

    if (categories.length > 0) {
      values.push(categories);
      conditions.push(`c.name = ANY($${values.length})`);
    }

    if (brands.length > 0) {
      values.push(brands);
      conditions.push(`b.name = ANY($${values.length})`);
    }

    let limitQuery = "";

    if (limit !== undefined && limit !== null && limit !== "") {
      values.push(Number(limit));
      limitQuery = `LIMIT $${values.length}`;
    }
    const filters = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const { rows } = await pool.query(
      `
    SELECT DISTINCT
      p.*,
      b.name AS brand_name
    FROM products AS p
    JOIN product_categories AS pc
      ON p.id = pc.product_id
    JOIN categories AS c
      ON c.id = pc.category_id
    JOIN brands AS b
      ON b.id = p.brand_id
    ${filters}
    ORDER BY ${fields.map((field) => `p.${field}`).join(", ")} ${direction}
    ${limitQuery};
    `,
      values,
    );

    return rows;
  }
*/
