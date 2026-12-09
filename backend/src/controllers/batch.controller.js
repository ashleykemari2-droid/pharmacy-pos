const pool = require('../config/db');

const createBatch = async (req, res) => {
  try {

    const {
      medicine_id,
      batch_number,
      quantity,
      expiry_date
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO batches
      (
        medicine_id,
        batch_number,
        quantity,
        expiry_date
      )
      VALUES ($1,$2,$3,$4)
      RETURNING *
      `,
      [
        medicine_id,
        batch_number,
        quantity,
        expiry_date
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch(error) {

    res.status(500).json({
      error: error.message
    });

  }
};
const getBatches = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT
        b.batch_id,
        m.medicine_name,
        b.batch_number,
        b.quantity,
        b.expiry_date
      FROM batches b
      JOIN medicines m
      ON b.medicine_id = m.medicine_id
      ORDER BY b.batch_id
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
  createBatch,
  getBatches
};