const express = require('express');
const router = express.Router();
const partnerController = require('../controllers/partnerController');

router.post('/', partnerController.createRequest);

module.exports = router;