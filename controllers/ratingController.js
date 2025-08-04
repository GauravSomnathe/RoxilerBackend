const { Rating } = require("../models");

exports.createRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    const existingRating = await Rating.findOne({
      where: { userId, storeId },
    });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
      return res.json({ message: "Rating updated", data: existingRating });
    }

    const newRating = await Rating.create({ userId, storeId, rating });
    res.status(201).json({ message: "Rating created", data: newRating });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getRatings = async (req, res) => {
  try {
    const userId = req.user.id;
    const ratings = await Rating.findAll({ where: { userId } });

    res.json({ message: "Ratings fetched", data: ratings });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.addRating = async (req, res) => {
  try {
    const { user_id, store_id, rating_value, comment } = req.body;

    const newRating = await db.Rating.create({ user_id, store_id, rating_value, comment });

    res.status(201).json({ message: 'Rating added successfully', rating: newRating });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};