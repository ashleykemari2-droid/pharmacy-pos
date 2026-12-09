const pool = require('../config/db');

const getDailySalesReport = async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT
        DATE(sale_date) AS day,
        COUNT(*) AS total_sales,
        SUM(total_amount) AS revenue
      FROM sales
      GROUP BY DATE(sale_date)
      ORDER BY day DESC
      `
    );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};
const getProfitReport = async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT
        SUM(si.quantity * si.unit_price) AS revenue,

        SUM(
          si.quantity * pi.cost_price
        ) AS costs

      FROM sale_items si

      JOIN batches b
        ON si.batch_id = b.batch_id

      JOIN purchase_items pi
        ON b.medicine_id = pi.medicine_id
      `
    );

    const revenue =
      Number(result.rows[0].revenue || 0);

    const costs =
      Number(result.rows[0].costs || 0);

    const profit =
      revenue - costs;

    res.json({
      revenue,
      costs,
      profit
    });

  } catch(error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  getDailySalesReport,
  getProfitReport
};