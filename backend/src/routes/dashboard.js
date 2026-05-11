const express = require('express');
const {
  getDashboardData,
  getWeeklyChart,
  getMonthlyChart,
  getLateResidents
} = require('../controllers/dashboardController');

const router = express.Router();

router.get('/', getDashboardData);
router.get('/charts/weekly', getWeeklyChart);
router.get('/charts/monthly', getMonthlyChart);
router.get('/late-residents', getLateResidents);

module.exports = router;
