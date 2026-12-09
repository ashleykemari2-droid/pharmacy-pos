
const pool = require('../config/db');

const createMedicine = async (req, res) => {
  try {
    const {
      medicine_name,
      barcode,
      description,
      cost_price,
      selling_price
    } = req.body;

    const result = await pool.query(
      `INSERT INTO medicines
      (
        medicine_name,
        barcode,
        description,
        cost_price,
        selling_price
      )
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [
        medicine_name,
        barcode,
        description,
        cost_price,
        selling_price
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
const getMedicines = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM medicines ORDER BY medicine_id'
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

const getMedicineById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM medicines WHERE medicine_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Medicine not found'
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
const updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      medicine_name,
      barcode,
      description,
      cost_price,
      selling_price
    } = req.body;

    const result = await pool.query(
      `
      UPDATE medicines
      SET
        medicine_name = $1,
        barcode = $2,
        description = $3,
        cost_price = $4,
        selling_price = $5
      WHERE medicine_id = $6
      RETURNING *
      `,
      [
        medicine_name,
        barcode,
        description,
        cost_price,
        selling_price,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Medicine not found'
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
const deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM medicines
      WHERE medicine_id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Medicine not found'
      });
    }

    res.json({
      message: 'Medicine deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


module.exports = {
  createMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine
};
