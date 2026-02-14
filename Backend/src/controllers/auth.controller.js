const User = require('../models/user.model')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();


// SIGNUP LOGIC

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check If User Exists already in db
        const userExists = await User.findOne({ email });
        if(userExists) return res.status(400).json({ Message: "User Already Exist." })
        // if user is new 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        }) 
        res.status(201).json({ Message: "User Created Successfully.", User: user });
    } catch (error) {
        res.status(500).json({ Error: error.message })
    }
} 

// Login Logic
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({ Message: "Invalid Credentials." });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.json({ Message: "Invalid Credentials." })

        const token = jwt.sign(
            {id: user._id}, 
            process.env.JWT_SECRET, 
            {expiresIn: "7d" }
        )
        res.json({ token, user });
    } catch (error) {
        res.status(500).json({ Error: error.message })
    }
};

