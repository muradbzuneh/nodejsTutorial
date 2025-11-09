const expreqress = require('express');
const router = expreqress.Router();
const path = require('path');

router.get('/index', (req, res) => {
        res.sendFile(path.join(__dirname, '..', 'views','subdir', 'index.html'));
    });
router.get('/test', (req, res) => {
        res.sendFile(path.join(__dirname, '..', 'views','subdir', 'test.html'));
    });
exports.router = router; 