const pool = require('../config/db');

const createPurchase = async (req, res) => {

  try {

    const {
      supplier_id,
      medicine_id,
      quantity,
      cost_price
    } = req.body;

    const purchaseResult = await pool.query(
      `
      INSERT INTO purchases
      (supplier_id)
      VALUES ($1)
      RETURNING *
      `,
      [supplier_id]
    );

    const purchaseId =
      purchaseResult.rows[0].purchase_id;

    await pool.query(
      `
      INSERT INTO purchase_items
      (
        purchase_id,
        medicine_id,
        quantity,
        cost_price
      )
      VALUES ($1,$2,$3,$4)
      `,
      [
        purchaseId,
        medicine_id,
        quantity,
        cost_price
      ]
    );
    await pool.query(
  `
  UPDATE batches
  SET quantity = quantity + $1
  WHERE medicine_id = $2
  `,
  [
    quantity,
    medicine_id
  ]
);

    res.status(201).json({
      message: 'Purchase created',
      purchase_id: purchaseId
    });

  } catch(error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  createPurchase
};