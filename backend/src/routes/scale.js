const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth');
const {
  createScale,
  getCurrentScale,
  listScalesByPeriod,
  updateScale,
  deleteScale,
  getNextResponsible
} = require('../controllers/scaleController');

const router = express.Router();

router.post('/', authenticate, authorize('admin'), createScale);
router.get('/current', getCurrentScale);
router.get('/list', listScalesByPeriod);
router.get('/next', getNextResponsible);
router.put('/:id', authenticate, authorize('admin'), updateScale);
router.delete('/:id', authenticate, authorize('admin'), deleteScale);

module.exports = router;
