const express = require('express');

const router = express.Router();

const {
  createSale,
  getSales
} = require('../controllers/sale.controller');

router.get('/', getSales);

router.post('/', createSale);

router.get('/test-sale', async (req, res) => {

  req.body = {
    batch_id: 1,
    quantity: 5
  };

  return createSale(req, res);

});


module.exports = router;