const express = require('express');

const router = express.Router();

const {
  getDailySalesReport,
  getProfitReport
} = require('../controllers/reports.controller');

router.get(
  '/daily-sales',
  getDailySalesReport
);
router.get(
  '/profit',
  getProfitReport
);

module.exports = router;