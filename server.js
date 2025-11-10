const {logger} = require('./middleware/logEvents');
const path = require('path');
const express = require('express');
const core = require('cors')
const errorHandler = require('./middleware/errorhandler');
const corsOptions  = require('./config/corsOptions');
const newuser = require('./routes/api/register');
const app = express();

// custom middileware logger
app.use(
    logger); 
//to get the link in diffe
// rent placec cross origin resource sharing

// to apply middleware to all routes we use app.use()
// built in middleware to handle urlencoded data in other word form data
// content-type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }));
// built in middleware for json
// content-type: application/json
app.use(core(corsOptions));
app.use(express.json());
// serve static files   
app.use('/', express.static(path.join(__dirname, 'public')));
app.use('/subdir',express.static(path.join(__dirname, 'public')));
const PORT = process.env.PORT || 3000;
app.use('/subdir', require('./routes/subdir').router);
app.use('/', require('./routes/root').router);
app.use('/api/employee', require('./routes/api/employee').router);
app.use('/api/auth', require('./routes/api/auth').router);
app.use('/api/register', require('./routes/api/register').router);
// app.all('*', (req, res) => {
//         res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
//     });
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  