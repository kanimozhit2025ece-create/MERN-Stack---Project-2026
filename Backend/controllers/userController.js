
const User = require('../models/User');

exports.userLogin = async(req, res, next) => {
    try {
        const {email, password} = req.body;
        const userData = await User.findOne({email});

        if(!userData) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        if(userData.password === password) {
            return res.status(200).json({
                message: "Login Successful"
            });
        }

        res.status(401).json({
            message: "Incorrect Password"
        });
    }
    catch(err) {
        next(err);
    }
}

exports.userSignup = async(req, res, next) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if(user) {
            return res.status(401).json({
                message: "User Already Exist"
            });
        }

        const newUser = await User.create({
            email,
            password
        });

        res.status(201).json({
            message: "User Created Successfully",
            user: newUser
        });
    }
    catch(err) {
        next(err);
    }
}
