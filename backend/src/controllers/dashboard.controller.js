const pool = require('../config/db');

const getDashboardStats = async (req, res) => {

  try {

    const medicines = await pool.query(
      'SELECT COUNT(*) FROM medicines'
    );

    const customers = await pool.query(
      'SELECT COUNT(*) FROM customers'
    );

    const sales = await pool.query(
      'SELECT COUNT(*) FROM sales'
    );

    const suppliers = await pool.query(
      'SELECT COUNT(*) FROM suppliers'
    );

    res.json({
      totalMedicines:
        medicines.rows[0].count,

      totalCustomers:
        customers.rows[0].count,

      totalSales:
        sales.rows[0].count,

      totalSuppliers:
        suppliers.rows[0].count
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  getDashboardStats
};