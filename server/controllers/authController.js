const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/genrateToken");
const sendEmail = require("../utils/sendEmail");

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Please fill all fields",
      });
    }

    // Check existing user
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        success: false,
        msg: "User already exists. Please login.",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "Failed to create user",
      });
    }

    // Generate OTP
    const OTP = Math.floor(100000 + Math.random() * 900000).toString();

    const message = `
Welcome ${name},

Thank you for registering with ShopStore.

Your OTP is: ${OTP}
`;

    // Send Email
    await sendEmail(
      email,
      "Welcome to ShopStore - OTP Verification",
      message
    );

    return res.status(201).json({
      success: true,
      msg: "User registered successfully. Please check your email.",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      msg: err.message,
    });
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Please provide email and password",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "Invalid email",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        msg: "Invalid password",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Login successful",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      msg: err.message,
    });
  }
};

// Get All Users
const getAllUser = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      msg: err.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getAllUser,
};