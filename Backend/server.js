
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const issueRouter = require('./routes/issueRouter');
const userRouter = require('./routes/userRouter');
const cors = require('cors');
const helmet = require('helmet');
const errorMiddleware = require('./middleware/errorMiddleware');
const app = express();
const cookieParser = require('cookie-parser');

dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(helmet());


app.use('/issue', issueRouter);
app.use('/api', userRouter);
app.use(errorMiddleware);
connectDB();

app.listen(process.env.PORT, () => {
    console.log(`Server running on Port http://localhost:${process.env.PORT}`);
});
