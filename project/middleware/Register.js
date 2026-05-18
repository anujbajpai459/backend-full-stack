const User = require("../models/User");
const Register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password
    } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields required"
      });
    }
    const existUser = await User.findOne({
      email
    });
    if (existUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      message: "error"
    });
  }
};

module.exports = Register;