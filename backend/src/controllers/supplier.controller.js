const pool = require('../config/db');

const createSupplier = async (req, res) => {
  try {

    const {
      supplier_name,
      phone_number,
      email,
      address
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO suppliers
      (
        supplier_name,
        phone_number,
        email,
        address
      )
      VALUES ($1,$2,$3,$4)
      RETURNING *
      `,
      [
        supplier_name,
        phone_number,
        email,
        address
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

const getSuppliers = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT *
      FROM suppliers
      ORDER BY supplier_id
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
  createSupplier,
  getSuppliers
};