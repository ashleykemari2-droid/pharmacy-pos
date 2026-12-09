const pool = require('../config/db');

const getPrescriptions = async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT *
      FROM prescriptions
      ORDER BY prescription_id DESC
      `
    );

    res.json(result.rows);

  } catch(error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  getPrescriptions
};