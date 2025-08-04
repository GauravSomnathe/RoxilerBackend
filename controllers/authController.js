const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require('../models');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

const signup = catchAsync(async (req, res, next) => {
  const { name, email, password, address, role } = req.body;

  // Validation
  if (!name || !email || !password || !address) {
    return next(new AppError("All fields are required.", 400));
  }

  if (name.length > 255 || email.length > 255 || address.length > 500) {
    return next(new AppError("Field lengths exceed maximum allowed.", 400));
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return next(new AppError("Please provide a valid email address.", 400));
  }

  if (password.length < 8) {
    return next(new AppError("Password must be at least 8 characters long.", 400));
  }

  try {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return next(new AppError("User with this email already exists.", 409));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role,
    });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      status: "success",
      message: "User registered successfully.",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Database error:', error);
    return next(new AppError(`Registration failed: ${error.message}`, 400));
  }
});

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError("Please provide email and password.", 400));
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return next(new AppError("Incorrect email or password.", 401));
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return next(new AppError("Incorrect email or password.", 401));
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({
    status: "success",
    message: "Login successful.",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
    },
  });
});

module.exports = { signup, login };