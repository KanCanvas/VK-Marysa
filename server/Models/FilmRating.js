const mongoose = require("mongoose");

const FilmRatingSchema = new mongoose.Schema({
  filmId: {
    type: Number,
    required: true
  },
  userId: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  filmName: {
    type: String,
    required: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Индекс для уникальности рейтинга пользователя для конкретного фильма
FilmRatingSchema.index({ filmId: 1, userId: 1 }, { unique: true });

const FilmRatingModel = mongoose.model("FilmRating", FilmRatingSchema);

module.exports = { FilmRatingModel };




