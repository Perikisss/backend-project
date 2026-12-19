const express = require('express');
const { getHomePage, postCalculateBmi } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', getHomePage);
router.post('/calculate-bmi', postCalculateBmi);

module.exports = router;