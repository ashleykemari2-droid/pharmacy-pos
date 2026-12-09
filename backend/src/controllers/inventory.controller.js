const pool = require('../config/db');

const getLowStockMedicines = async (req, res) => {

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
      WHERE b.quantity <= 10
      ORDER BY b.quantity ASC
      `
    );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};
const getExpiringMedicines = async (req, res) => {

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
      WHERE b.expiry_date <= CURRENT_DATE + INTERVAL '30 days'
      ORDER BY b.expiry_date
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
  getLowStockMedicines,
  getExpiringMedicines
};