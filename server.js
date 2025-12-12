const {logger} = require('./middleware/logEvents');
const path = require('path');
const express = require('express');
const core = require('cors')
const errorHandler = require('./middleware/errorhandler');
const corsOptions  = require('./config/corsOptions');
const credentials = require('./middleware/credentials');
const cookieParser = require('cookie-parser');
const verifyJWT = require('./middleware/verfiyJWT');
const newuser = require('./routes/api/register');
const app = express();

const PORT = process.env.PORT || 3000;

// custom middileware logger
app.use(logger); 
// Handle options credentials check - before CORS!
// and fetch cookies credentials requirement
app.use(credentials);
//to get the link in different placec cross origin resource sharing
// to apply middleware to all routes we use app.use()
// built in middleware to handle urlencoded data in other word form data
// content-type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }));
// built in middleware for json
// content-type: application/json
app.use(core(corsOptions));
app.use(express.json());
//middleware for cookies
app.use(cookieParser());
// serve static files   
app.use('/', express.static(path.join(__dirname, 'public')));
//routes
app.use('/subdir',express.static(path.join(__dirname, 'public')));
app.use('/subdir', require('./routes/subdir').router);
app.use('/', require('./routes/root').router);
app.use('/api/auth', require('./routes/auth').router);
app.use('/api/register', require('./routes/api/register').router);
app.use('/refresh', require('./routes/refresh'));
app.use('/logout', require('./routes/logout'));

app.use(verifyJWT);
app.use('/api/employee', require('./routes/api/employee').router);

app.all('*', (req, res) => {
    res.status(404);
    if (req.accepts('html')) {
        res.sendFile(path.join(__dirname, 'views', '404.html'));
    } else if (req.accepts('json')) {
        res.json({ "error": "404 Not Found" });
    } else {
        res.type('txt').send("404 Not Found");
    }
});


app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  