const {logger} = require('./middleware/logEvents');
const path = require('path');
const express = require('express');
const errorHandler = require('./middleware/errorhandler');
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
app.use(express.json());
// serve static files   
app.use('/', express.static(path.join(__dirname, 'public')));
app.use('/subdir',express.static(path.join(__dirname, 'public')));
const PORT = process.env.PORT || 3000;
app.use('/subdir', require('./routes/subdir').router);
app.use('/', require('./routes/root').router);
app.use('/api/employee', require('./routes/api/employee').router);
// app.all('*', (req, res) => {
//         res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
//     });
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  