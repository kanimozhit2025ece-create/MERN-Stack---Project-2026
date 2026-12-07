
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');
const issueRouter = require('./routes/issueRouter');
const userRouter = require('./routes/userRouter');
const cors = require('cors');
const helmet = require('helmet');
const errorMiddleware = require('./middleware/errorMiddleware');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(helmet());
app.use(cookieParser());

app.use('/issue', issueRouter);
app.use('/api', userRouter);

app.use(errorMiddleware);

connectDB();

module.exports = app;
