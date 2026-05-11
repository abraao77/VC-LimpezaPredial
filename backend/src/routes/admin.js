const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth');
const {
  listResidents,
  promoteToAdmin,
  deactivateResident,
  activateResident,
  deleteCleaningRecord,
  reassignScale,
  getGeneralReport
} = require('../controllers/adminController');

const router = express.Router();

// Middleware de autorização admin para todas as rotas
router.use(authenticate, authorize('admin'));

// Gerenciar moradores
router.get('/residents/list', listResidents);
router.put('/residents/:id/promote', promoteToAdmin);
router.put('/residents/:id/deactivate', deactivateResident);
router.put('/residents/:id/activate', activateResident);

// Gerenciar registros
router.delete('/records/:id', deleteCleaningRecord);

// Reatribuir escala
router.put('/scales/:scaleId/reassign', reassignScale);

// Relatórios
router.get('/reports/general', getGeneralReport);

module.exports = router;
