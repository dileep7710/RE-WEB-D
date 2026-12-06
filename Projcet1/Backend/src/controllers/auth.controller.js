const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


async function registerUser(req, res){
    try {
        const { username, email, password, role ="user" } = req.body;

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "User already exists with this email"
            });
        }

        const user = await userModel.create ({
            username, email, password
        })

        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET)

        res.cookie("token", token);
        
        return res.status(201).json({
            message: "User registered successfully",
            user, token
        })
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: "User already exists with this email"
            });
        }
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


module.exports = { registerUser };