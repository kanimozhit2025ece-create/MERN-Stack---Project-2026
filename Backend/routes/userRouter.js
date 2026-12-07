
const express = require('express');
const {userLogin, userSignup,userLogout} = require('../controllers/userController');

const userRouter = express.Router();

userRouter.post('/login', userLogin);
userRouter.post('/signup', userSignup);
userRouter.post('/logout',userLogout);

module.exports = userRouter;
