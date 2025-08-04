const express = require("express");
const router = express.Router();
const authenticateToken = require("../middlewares/auth");
const {
  createStore,
  getStores,
  getAllStores,
  getStoreRatings,
  getStoresWithUserRatings,
  submitRating,
} = require("../controllers/storeController");

// POST /api/stores/
router.post("/", authenticateToken, createStore);

// GET /api/stores/
router.get("/", getAllStores);

// ✅ GET /api/stores/stores-with-ratings
router.get("/stores-with-ratings", authenticateToken, getStoresWithUserRatings);
router.post("/submitRating",authenticateToken, submitRating);
router.get("/getStoreRating",authenticateToken, getStoreRatings)

module.exports = router;
