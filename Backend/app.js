
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');
const issueRouter = require('./routes/issueRouter');
const userRouter = require('./routes/userRouter');
const notificationRouter = require('./routes/notificationRouter');
const cors = require('cors');
const helmet = require('helmet');
const errorMiddleware = require('./middleware/errorMiddleware');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174','https://mern-stack-project-2026-blue.vercel.app'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
}));
app.use(helmet());
app.use(cookieParser());

app.use('/issue', issueRouter);
app.use('/api', userRouter);
app.use('/notification', notificationRouter);

app.use(errorMiddleware);

connectDB();

module.exports = app;
