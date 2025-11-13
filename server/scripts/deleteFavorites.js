const mongoose = require("mongoose");
const { FilmFavorite } = require("../Models/FilmFavorites");

// Строка подключения к MongoDB (из db.js)
const MONGODB_URI = "mongodb://127.0.0.1:27017/mathdb";

async function deleteFavorites() {
  try {
    // Подключение к MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Массив ID документов для удаления
    const idsToDelete = [
      "6900a1efd4cde39963b1cd7c",
      "6900aedfc1a8e18840cb0bee",
      "690cb5f56d5da30e46a8bf55"
    ];

    // Удаление документов по _id
    const result = await FilmFavorite.deleteMany({
      _id: { $in: idsToDelete.map(id => new mongoose.Types.ObjectId(id)) }
    });

    console.log(`Удалено документов: ${result.deletedCount}`);

    // Альтернативно: удалить все записи пользователя
    // const result = await FilmFavorite.deleteMany({ userId: "eee@mail.ru" });
    // console.log(`Удалено документов: ${result.deletedCount}`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

deleteFavorites();

