const express = require('express');

const router = express.Router();

const {
  createMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine
} = require('../controllers/medicine.controller');
router.get('/test', (req, res) => {
  res.json({
    message: 'Medicine route working'
  });
});

router.get('/', getMedicines);

router.get('/:id', getMedicineById);

router.post('/', createMedicine);
router.put('/:id', updateMedicine);

router.delete('/:id', deleteMedicine);

module.exports = router;