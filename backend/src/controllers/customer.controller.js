const pool = require('../config/db');

const createCustomer = async (req, res) => {
  try {

    const {
      first_name,
      last_name,
      phone_number,
      email
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO customers
      (
        first_name,
        last_name,
        phone_number,
        email
      )
      VALUES ($1,$2,$3,$4)
      RETURNING *
      `,
      [
        first_name,
        last_name,
        phone_number,
        email
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

const getCustomers = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT *
      FROM customers
      ORDER BY customer_id
      `
    );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

 const getCustomerPurchaseHistory = async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT
        s.sale_id,
        s.sale_date,
        s.total_amount
      FROM sales s
      WHERE s.customer_id = $1
      ORDER BY s.sale_date DESC
      `,
      [id]
    );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};


module.exports = {
  createCustomer,
  getCustomers,
  getCustomerPurchaseHistory
};