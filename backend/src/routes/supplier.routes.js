const express = require('express');

const router = express.Router();

const {
  createSupplier,
  getSuppliers
} = require('../controllers/supplier.controller');

router.get('/', getSuppliers);

router.post('/', createSupplier);

module.exports = router;