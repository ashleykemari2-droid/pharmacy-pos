const pool = require('../config/db');

const createSale = async (req, res) => {

  try {

    const {
  batch_id,
  quantity,
  customer_id
} = req.body;
    console.log(req.body);
    const batchResult = await pool.query(
      `
      SELECT
        b.batch_id,
        b.quantity,
        m.selling_price
      FROM batches b
      JOIN medicines m
        ON b.medicine_id = m.medicine_id
      WHERE b.batch_id = $1
      `,
      [batch_id]
    );

    if (batchResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Batch not found'
      });
    }

    const batch = batchResult.rows[0];

    if (batch.quantity < quantity) {
    return res.status(400).json({
    message: `Not enough stock available. Only ${batch.quantity} remaining.`
    });
    }

    const totalAmount =
      quantity * batch.selling_price;

    const saleResult = await pool.query(
      `
      INSERT INTO sales
      (total_amount, customer_id)
      VALUES ($1, $2)
      RETURNING *
      `,
      [
  totalAmount,
  customer_id
]
    );

    const saleId =
      saleResult.rows[0].sale_id;

    await pool.query(
      `
      INSERT INTO sale_items
      (
        sale_id,
        batch_id,
        quantity,
        unit_price
      )
      VALUES ($1,$2,$3,$4)
      `,
      [
        saleId,
        batch_id,
        quantity,
        batch.selling_price
      ]
    );

    await pool.query(
      `
      UPDATE batches
      SET quantity = quantity - $1
      WHERE batch_id = $2
      `,
      [
        quantity,
        batch_id
      ]
    );

    res.status(201).json({
      message: 'Sale completed',
      sale_id: saleId,
      total: totalAmount
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};
const getSales = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT *
      FROM sales
      ORDER BY sale_id DESC
      `
    );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  createSale,
  getSales
};