const express = require('express');

const router = express.Router();

const {
  getLowStockMedicines,
  getExpiringMedicines
} = require('../controllers/inventory.controller');

router.get('/low-stock', getLowStockMedicines);
router.get(
  '/expiring',
  getExpiringMedicines
);

module.exports = router;