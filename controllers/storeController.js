// controllers/storeController.js
const { Store, Rating, User } = require("../models");
const { Op, QueryTypes } = require("sequelize");
const sequelize = require("../config/db");

// Create a new store
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch all stores with optional filters
exports.getAllStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const filters = {};
    if (name) filters.name = { [Op.like]: `%${name}%` };
    if (address) filters.address = { [Op.like]: `%${address}%` };

    const stores = await Store.findAll({ where: filters });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch ratings for a specific store (Sequelize version)
exports.getStoreRatings = async (req, res) => {
  const storeOwnerId = req.user.id;

  try {
    const store = await sequelize.query(
      `SELECT id FROM stores WHERE owner_id = ? LIMIT 1`,
      {
        replacements: [storeOwnerId],
        type: QueryTypes.SELECT,
      }
    );

    if (store.length === 0) {
      return res.status(404).json({ message: "Store not found for this owner." });
    }

    const storeId = store[0].id;

    const ratings = await sequelize.query(
      `
      SELECT u.name AS userName, r.rating AS value
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
      `,
      {
        replacements: [storeId],
        type: QueryTypes.SELECT,
      }
    );

    const avgResult = await sequelize.query(
      `
      SELECT AVG(r.rating) AS averageRating
      FROM ratings
      WHERE store_id = ?
      `,
      {
        replacements: [storeId],
        type: QueryTypes.SELECT,
      }
    );

    const averageRating = avgResult[0]?.averageRating || 0;

    res.json({
      ratings,
      averageRating: parseFloat(averageRating).toFixed(2),
    });

  } catch (error) {
    console.error("Error fetching store ratings:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// Get all stores for a user including their ratings
exports.getStoresWithUserRatings = async (req, res) => {
  try {
    const userId = req.user.id;

    const stores = await Store.findAll({
      include: [
        {
          model: Rating,
          where: { user_id: userId },
          required: false,
        },
      ],
    });

    const formattedStores = stores.map((store) => ({
      id: store.id,
      name: store.name,
      address: store.address,
      rating: store.Ratings[0]?.rating || null,
    }));

    res.json(formattedStores);
  } catch (error) {
    console.error("Error fetching stores with ratings:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Submit or update a user rating
exports.submitRating = async (req, res) => {
  const { storeId, rating } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  try {
    const [existing] = await sequelize.query(
      "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
      {
        replacements: [userId, storeId],
        type: QueryTypes.SELECT,
      }
    );

    if (existing) {
      await sequelize.query(
        "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
        {
          replacements: [rating, userId, storeId],
          type: QueryTypes.UPDATE,
        }
      );
    } else {
      await sequelize.query(
        "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
        {
          replacements: [userId, storeId, rating],
          type: QueryTypes.INSERT,
        }
      );
    }

    res.json({ message: "Rating submitted successfully" });
  } catch (err) {
    console.error("Rating submission error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
