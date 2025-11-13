const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  userId: {
    type: String, // stores user's email
    required: true
  },
  filmId: {
    type: String, // stores film id as string
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

FavoriteSchema.index({ userId: 1, filmId: 1 }, { unique: true });

const FilmFavorite = mongoose.model("Favorite", FavoriteSchema);
module.exports = { FilmFavorite };
