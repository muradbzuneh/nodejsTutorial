const express = require('express');
const router = express.Router();
const logoutController = require('../controllers/logoutcontroller');

router.get('/', logoutController.handleLogout);

module.exports.router = router;