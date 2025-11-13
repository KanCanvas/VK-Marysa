const mongoose = require("mongoose");

const WachedMovieSchema = new mongoose.Schema({
  userId: {
    type: String, // stores user's email
    required: true
  },
  filmSrc: {
    type: String, // stores film id as string
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});


WachedMovieSchema.index({ userId: 1, filmSrc: 1 }, { unique: true });

const WachedMovie = mongoose.model("WatchedMovie", WachedMovieSchema);
module.exports = { WachedMovie };