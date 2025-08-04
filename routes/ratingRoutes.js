const express = require("express");
const router = express.Router();
const authenticateToken = require("../middlewares/auth");
const { createRating, getRatings } = require("../controllers/ratingController");

router.post("/", authenticateToken, createRating);
router.get("/", getRatings);

module.exports = router;
