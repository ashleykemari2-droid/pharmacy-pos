const express = require('express');

const router = express.Router();

const {
  createBatch,
  getBatches
} = require('../controllers/batch.controller');

router.get('/', getBatches)
router.post('/', createBatch);

module.exports = router;