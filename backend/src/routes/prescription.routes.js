const express = require('express');

const router = express.Router();

const {
  getPrescriptions
} = require('../controllers/prescription.controller');

router.get('/', getPrescriptions);

module.exports = router;