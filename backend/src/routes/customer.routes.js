const express = require('express');

const router = express.Router();

const {
  createCustomer,
  getCustomers,
  getCustomerPurchaseHistory
} = require('../controllers/customer.controller');

router.get('/', getCustomers);

router.get('/:id/purchase-history', getCustomerPurchaseHistory);
router.post('/', createCustomer);

module.exports = router;