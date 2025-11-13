const mongoose = require("mongoose");

// Схема для название фильмов
const NameFilmSchema = new mongoose.Schema({
    userId: {
        type: String, // stores user's email
        required: true
      },
      filmname: {
        type: String, // stores film id as string
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
});

NameFilmSchema.index({ userId: 1, filmname: 1 }, { unique: true });

// Модель для название фильмов, модель это инструмент для работы с БД по заданной схеме которая описана выше
const NameFilm = mongoose.model("NameFilms", NameFilmSchema);

module.exports = {NameFilm};