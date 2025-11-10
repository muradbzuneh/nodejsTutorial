const express = require('express');
const router = express.Router();
const newuser = require('../../controllers/authController');

router.post('/', newuser.handleLogin , (req, res) =>{
 res.json(newuser);
})

module.exports.router = router;