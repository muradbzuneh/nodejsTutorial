const express = require('express');
const router = express.Router();
const newuser = require('../../controllers/registerContoller');

router.post('/', newuser.handleNewUser, (req, res) =>{
 res.json(newuser);
})

module.exports.router = router;