const http = require('http');
const path = require('path');
const express = require('express');
const app = express();
// custom middileware logger
app.use((req, res, next) => {
    console.log(`${req.method}\t${req.path}`);
    next();
});

// to apply middleware to all routes we use app.use()
// built in middleware to handle urlencoded data in other word form data
// content-type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }));
// built in middleware for json
// content-type: application/json
app.use(express.json());
// serve static files   
app.use(express.static(path.join(__dirname, 'public')));

app.use
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'views', 'index.html'));
    });

app.get('/new-page', (req, res) => {
        res.sendFile(path.join(__dirname, 'views', 'new-page.html'));
    });

app.get('/old-page', (req, res) => {
        res.redirect(301, '/index.html');
    });

// app.get('/*', (req, res) => {
//         res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
//     });

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  