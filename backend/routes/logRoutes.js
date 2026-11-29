const express = require('express');
const protect = require('../middleware/auth');
const { createLog, getLogs } = require('../controllers/logController');

const router = express.Router();

router.use(protect);

router.post('/daily', createLog);
router.get('/daily', getLogs);

module.exports = router;
