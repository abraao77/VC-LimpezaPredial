const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth');
const {
  createCleaningRecord,
  uploadPhotos,
  confirmCleaning,
  listRecords,
  getRecord,
  approveRecord,
  rejectRecord
} = require('../controllers/cleaningRecordController');

const router = express.Router();

router.post('/', authenticate, createCleaningRecord);
router.post('/:id/photos', authenticate, uploadPhotos);
router.post('/:id/confirm', authenticate, confirmCleaning);
router.get('/', listRecords);
router.get('/:id', getRecord);
router.put('/:id/approve', authenticate, authorize('admin'), approveRecord);
router.put('/:id/reject', authenticate, authorize('admin'), rejectRecord);

module.exports = router;
