require('dotenv').config({path: './config/.env'});
const express = require('express');     
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const PORT = process.env.PORT || 3000;   
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// routes
const contactRoute = require('./routes/contact');
const eventRoute = require('./routes/event');
const gallaryRoute = require('./routes/gallary');
const noticeRoute = require('./routes/notice');
const teacherRoute = require('./routes/teacher');


app.use('/api/contact', contactRoute);
app.use('/api/event', eventRoute);
app.use('/api/gallary', gallaryRoute);
app.use('/api/notice', noticeRoute);
app.use('/api/teacher', teacherRoute);
app.use('/api/users', require('./routes/user'));

app.get('/', (req, res) => {
    res.send('Welcome to the SMS System API');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});