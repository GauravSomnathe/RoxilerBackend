const express = require("express");
const router = express.Router();

// ✅ Make sure this path is correct
const authController = require("../controllers/authController");

// ✅ Confirm the function names match what's exported from authController.js
router.post("/signup", authController.signup); // use .signup if that's what you exported
router.post("/login", authController.login);

module.exports = router;
