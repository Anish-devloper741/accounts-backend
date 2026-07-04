const User       = require("../models/userModel");
const bcrypt     = require("bcrypt");
const jwt        = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const getUsers = async (req, res) => {
  const data = await User.find().select("-password");
  res.json(data);
};

const register = async (req, res) => {
  try {
    const { fullName, phoneNumber, password } = req.body;

    const existing = await User.findOne({ phoneNumber });
    if (existing) return res.status(409).json({ message: "User Already Exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const createUser     = await User.create({ fullName, phoneNumber, password: hashedPassword });

    const token = jwt.sign({ id: createUser._id }, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      message: "Registered successfully",
      userId:  createUser._id,
      token,
      user: { fullName: createUser.fullName, phoneNumber: createUser.phoneNumber },
    });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { phoneNumber, password } = req.body;

    const user = await User.findOne({ phoneNumber });
    if (!user) return res.status(404).json({ message: "User not Found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    // Returns user object so LoginScreen can save fullName to AsyncStorage
    res.json({
      message: "Login successful",
      token,
      user: { fullName: user.fullName, phoneNumber: user.phoneNumber },
    });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { fullName, phoneNumber } = req.body;

    if (!fullName && !phoneNumber) {
      return res.status(400).json({ message: "Provide at least one field to update" });
    }
    if (phoneNumber && phoneNumber.length !== 10) {
      return res.status(400).json({ message: "Phone number must be exactly 10 digits" });
    }

    const updateData = {};
    if (fullName)    updateData.fullName    = fullName.trim();
    if (phoneNumber) updateData.phoneNumber = phoneNumber;

    const updatedUser = await User.findByIdAndUpdate(req.userId, updateData, { new: true }).select("-password");
    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deleteUserData = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.userId);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "All user data deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { getUsers, register, login, updateUser, deleteUserData };