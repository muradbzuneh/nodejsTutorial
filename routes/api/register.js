const express = require('express');
const router = express.Router();
const newuser = require('../../controllers/registerContoller');

router.post('/', newuser.handleNewUser)

module.exports.router = router;