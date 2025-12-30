const User = require('../models/User');
const jwt = require('jsonwebtoken');


//Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' }
    );
}

// Register User
exports.registerUser = async (req, res) => {



    try {

        const { fullName, email, password, profileImageUrl } = req.body;
        // Validation 
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        //check if email already exists
        const existingsUser = await User.findOne({ email })
        if (existingsUser) {
            return res.status(400).json({ message: 'Email already in use' });
        }

        // Create new user
        const newUser = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });

        res.status(201).json({
            id: newUser._id,
            user: newUser,
            token: generateToken(newUser._id)
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

// Login User
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    //Validation
    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.status(200).json({
            id: user._id,
            user: user,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }

}

// Get User Profile
exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'User not found' });
        }
    }
}


