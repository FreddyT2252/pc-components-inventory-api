const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "pc_inventory",
  waitForConnections: true,
  connectionLimit: 5,
  decimalNumbers: true
});

function validProduct(body) {
  return typeof body.sku === "string" &&
    body.sku.trim().length > 0 &&
    typeof body.name === "string" &&
    body.name.trim().length > 0 &&
    Number.isInteger(body.stock) &&
    body.stock >= 0 &&
    typeof body.price === "number" &&
    Number.isFinite(body.price) &&
    body.price >= 0;
}

function handleError(err, res) {
  console.error(err.message);

  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ error: "SKU already exists" });
  }

  res.status(500).json({ error: "Database operation failed" });
}

app.get("/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

// READ all products
app.get("/products", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, sku, name, stock, price FROM products ORDER BY id"
    );
    res.json(rows);
  } catch (err) {
    handleError(err, res);
  }
});

// READ one product
app.get("/products/:id", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, sku, name, stock, price FROM products WHERE id = ?",
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    handleError(err, res);
  }
});

// CREATE
app.post("/products", async (req, res) => {
  if (!validProduct(req.body)) {
    return res.status(400).json({ error: "Invalid product data" });
  }

  const { sku, name, stock, price } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO products (sku, name, stock, price) VALUES (?, ?, ?, ?)",
      [sku.trim(), name.trim(), stock, price]
    );

    res.status(201).json({
      message: "Product created",
      id: result.insertId
    });
  } catch (err) {
    handleError(err, res);
  }
});

// UPDATE
app.put("/products/:id", async (req, res) => {
  if (!validProduct(req.body)) {
    return res.status(400).json({ error: "Invalid product data" });
  }

  const { sku, name, stock, price } = req.body;

  try {
    const [result] = await db.execute(
      "UPDATE products SET sku=?, name=?, stock=?, price=? WHERE id=?",
      [sku.trim(), name.trim(), stock, price, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product updated" });
  } catch (err) {
    handleError(err, res);
  }
});

// DELETE
app.delete("/products/:id", async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM products WHERE id = ?",
      [req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  } catch (err) {
    handleError(err, res);
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`PC Inventory API running on port ${PORT}`);
});
