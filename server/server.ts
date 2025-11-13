const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const {WebSocketServer} = require("ws");
const { connectDB } = require("./db.js");
const { CountModel } = require("./Models/Count.js");
const { FilmRatingModel } = require("./Models/FilmRating.js");
const {FilmFavorite} = require("./Models/FilmFavorites.js");
const {WachedMovie} = require("./Models/WatchedMovie.js");
const {NameFilm} = require("./Models/NameFilm.js")
require('dotenv').config(); // Для переменных окружения

const app = express();
connectDB();

// Проверяем, что модели импортированы правильно
console.log('🔍 FilmRatingModel imported:', !!FilmRatingModel);
console.log('🔍 CountModel imported:', !!CountModel);
console.log('🔍 FilmFavorite imported:', !!FilmFavorite);
console.log('🔍 WachedMovie imported:', !!WachedMovie);

// ======= Мидлвары =======
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173', 'http://127.0.0.1:3000', 'http://localhost:5174'], // Адреса клиентского приложения
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-count', 'Favorites'],
  credentials: true
}));
app.use(express.json()); // Для обработки JSON-запросов

// ======= Переменные окружения =======
const JWT_SECRET = process.env.JWT_SECRET || 'secret_key'; // Секретный ключ для JWT

// ======= Пути к файлам =======
const usersFilePath = path.join(__dirname, 'users.json');

// ======= Утилиты для работы с файлами =======

// Чтение пользователей из файла
const readUsersFromFile = () => {
  if (fs.existsSync(usersFilePath)) {
    const data = fs.readFileSync(usersFilePath, 'utf-8');
    return JSON.parse(data);
  }
  return [];
};

// Запись пользователей в файл
const writeUsersToFile = (users) => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

// ======= Маршрут для регистрации =======
// Маршрут для регистрации пользователя
app.post('/register', async (req, res) => {
  console.log('🔵 Registration request received:', req.body);
  try {
    const body = req.body as {email: string, password: string, name: string};
    const { email, password, name } = body;

    // Проверка на наличие обязательных полей
    if (!email) {
      return res.status(400).send('Email is required');
    }
    if (!password) {
      return res.status(400).send('Password is required');
    }
    if (!name) {
      return res.status(400).send('Name is required');
    }

    // Проверка на существование пользователя
    const users = readUsersFromFile();
    const userExists = users.find(user => user.email === email);

    if (userExists) {
      return res.status(400).send('User already exists');
    }

    // Хеширование пароля
    const hashedPassword = await bcrypt.hash(password, 10);

    // Создание нового пользователя
    const newUser = {
      email,
      password: hashedPassword,
      name, // Сохраняем имя
    };

    // Добавление нового пользователя в список
    users.push(newUser);
    writeUsersToFile(users);

    console.log('✅ User registered successfully:', email);
    res.status(201).send('User registered successfully');
  } catch (error) {
    console.error('❌ Error during registration:', error);
    res.status(500).send('Error during registration');
  }
});


// Маршрут для авторизации
app.post('/login', async (req, res) => {
  try {
    const body = req.body as {email: string, password: string};
    const { email, password } = body;

    if (!email || !password) {
      return res.status(400).send('Email and password are required');
    }

    const users = readUsersFromFile();
    const user = users.find(user => user.email === email);

    if (!user) {
      return res.status(400).send('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send('Invalid credentials');
    }

    // Включаем name в данные токена
    const token = jwt.sign({ email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).send('Error during login');
  }
});


// Маршрут для получения профиля
app.get('/profile', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).send('Unauthorized');
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const users = readUsersFromFile();
    const user = users.find(user => user.email === decoded.email);

    if (!user) {
      return res.status(404).send('User not found');
    }

    // Возвращаем email и name
    res.json({
      email: user.email,
      name: user.name,  // Возвращаем поле name
    });
  } catch (error) {
    console.error('Error in profile route:', error);
    res.status(401).send('Invalid token');
  }
});

app.options("/math", (req, res) => {
  res.sendStatus(204);
});

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).send("Unauthorized");
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // теперь decoded.email / decoded.id будут доступны
    next();
  } catch (err) {
    return res.status(401).send("Invalid token");
  }
};

app.post("/watchedMovie", authMiddleware, async (req, res) => {
  console.log("watchedMovie:", req.headers);
  console.log("BODY", req.body);
  try{
    console.log('HEADERS', req.headers);
    console.log('USER', req.user);
    console.log('BODY', req.body);
    const userId = req.user.email;
    const {filmSrc} = req.body;

    console.log('FIND_ONE start');
    const existing = await WachedMovie.findOne({userId, filmSrc});
    console.log('FIND_ONE result', !!existing);

    if(existing){
      return res.status(200).json({ message: "already_favorited" });
    }

    const saved = await new WachedMovie({userId, filmSrc}).save();
    console.log("SAVED", saved._id);
    res.status(201).json({message: "Saved"}); 
  }catch(err){
    console.error('SAVE ERROR code/name:', err?.code, err?.codeName);
    console.error('SAVE ERROR msg:', err?.message);
    return res.status(500).json({ message: err?.message, code: err?.code });
  }
});

app.get("/watchedMovie", authMiddleware, async (req, res) => {
  try{
    const userId = req.user.email;
    const filmSrc = await WachedMovie.find({userId});

    res.json({filmSrc});
    console.log(filmSrc);
  }catch(error){
    res.status(500).json({message: "server error"});
  }
});

// Регистрация POST запроса на котором при поиске path пути запустится асинхронная анонимная функция
app.post("/NameFilm", authMiddleware, async (req, res) => {
  console.log("NameFilm POST request reseived");
  try{
    if(mongoose.connection.readyState !== 1){
      console.error("❌ Database not connected! State:", mongoose.connection.readyState);
      return res.status(500).json({ error: "Database not connected" });
    }
    console.log("✅ Database connected, state:", mongoose.connection.readyState);

    const userId = req.user.email;
    const {namefilm} = req.body;

    if(!namefilm){
      return res.status(400).json({ error: "filmId is required" });
    }

    const filmName = String(namefilm);

    const existing = await NameFilm.findOne({userId, filmname: filmName});
    if(existing){
      return res.status(200).json({ message: "already_nameFilm" });
    }

    const newNameFilm = new NameFilm({userId, filmname: filmName});
    const doc = await newNameFilm.save();

    return res.status(201).json({message: "Succes", data: {_id: doc._id, filmname: doc.filmname}})

  }catch(err){
    console.error("❌ Error in /favorites:", err);
    res.status(500).json({ error: "server error", details: err.message, name: err.name });
  }
});

app.get("/NameFilm/:filmname", authMiddleware, async (req, res) => {
  try{
    const userId = req.user.email;
    const { filmname } = req.params;

    const film = await NameFilm.find({userId, filmname});

    if(!film){
      return res.status(404).json({ message: "Фильм не найден" });
    }
    return res.json({film});
  }catch(err){
    console.log("Error", err);
  }
});

app.post("/favorites", authMiddleware, async (req, res) => {
  console.log("Favorites POST request received");
  try{
    // Проверка подключения к БД
    if (mongoose.connection.readyState !== 1) {
      console.error("❌ Database not connected! State:", mongoose.connection.readyState);
      return res.status(500).json({ error: "Database not connected" });
    }
    console.log("✅ Database connected, state:", mongoose.connection.readyState);

    const userId = req.user.email;
    const {filmId} = req.body;

    if (!filmId) {
      return res.status(400).json({ error: "filmId is required" });

    }

    // Приводим filmId к строке, так как в модели он String
    const filmIdStr = String(filmId);
    
    console.log("📋 Request data:", { userId, filmId: filmIdStr, filmIdType: typeof filmIdStr });
    console.log("🔍 FilmFavorite model:", !!FilmFavorite);

    const existing = await FilmFavorite.findOne({ userId, filmId: filmIdStr });
    console.log("🔎 Existing found:", existing ? { _id: existing._id, filmId: existing.filmId, userId: existing.userId } : "null");
    
    if(existing){
      return res.status(200).json({ message: "already_favorited" });
    }

    console.log("➕ Creating new favorite:", { userId, filmId: filmIdStr });
    const newFavorite = new FilmFavorite({userId, filmId: filmIdStr});
    console.log("📝 Document to save:", newFavorite);
    
    const doc = await newFavorite.save();
    console.log("✅ Favorite saved successfully:", { _id: doc._id, filmId: doc.filmId, userId: doc.userId });
    
    res.status(201).json({ message: "added", data: { _id: doc._id, filmId: doc.filmId } });
  } catch(err){
    console.error("❌ Error in /favorites:", err);
    console.error("❌ Error stack:", err.stack);
    console.error("❌ Error name:", err.name);
    res.status(500).json({ error: "server error", details: err.message, name: err.name });
  }
});

app.get("/favorites", authMiddleware, async (req, res) => {
  try{
    const userId = req.user.email;
    const favorites = await FilmFavorite.find({userId});

    res.json({favorites});
  } catch(err){
    console.log(err);
    res.status(500).json({error: "Error server"});
  }
});

app.delete("/favorites/:filmId", authMiddleware, async (req, res) => {
  try{
    const userId = req.user.email;
    const { filmId } = req.params;

    const deleted = await FilmFavorite.findOneAndDelete({userId, filmId});

    if(!deleted){
      return res.ststus(404).json({ error: "Фильм не найден в избранном" });
    }
    
    res.json({message: "Фильм успешно удалён из избранного"});
  }catch(err){
    console.log("Error", err);
    res.status(500).json({ error: "Ошибка сервера" });
  }
})

// принимает запрос число 5
let firstRun = true;
app.get("/math", async (req, res) => {
  console.log("REQ HEADERS IN /math:", req.headers); 

  // 1. Получаем значение из заголовков
  const rawCount = req.headers["x-count"];
  
  if (rawCount === undefined) {
    return res.status(400).json({
      error: "x-count header is required"
    });
  }

  const count = Number(rawCount);

  if (Number.isNaN(count)) {
    return res.status(400).json({
      error: `x-count must be a number, got: ${rawCount}`
    });
  }

  try {
    let newValue;
    if(firstRun){
      newValue = count;
      firstRun = false;
    } else {
      // 2. Берём последнее сохранённое значение (если его нет -> null)
    const latest = await CountModel.findOne().sort({ createdAt: -1 });

    // 3. Считаем новое = старое + текущее
    newValue = count + (latest?.value ?? 0);
    }

    // 4. Сохраняем новое значение в базу
    const saved = await new CountModel({ value: newValue }).save();

    console.log("Saved new accumulated value:", saved.value);

    // 5. Возвращаем клиенту новое накопленное значение
    return res.json({ received: newValue });

  } catch (err) {
    console.error("SERVER ERROR IN /math:", err);
    return res.status(500).json({ error: err.message });
  }
});

// ======= Эндпоинты для рейтингов фильмов =======

// Сохранение/обновление рейтинга фильма
app.post('/film-rating', async (req, res) => {
  try {
    console.log('🔵 Film rating request received:', req.body);
    
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      console.log('❌ No token provided');
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('✅ Token decoded for user:', decoded.email);
    
    const { filmId, rating, filmName } = req.body;
    console.log('📊 Rating data:', { filmId, rating, filmName });

    if (!filmId || !rating) {
      console.log('❌ Missing required fields:', { filmId, rating });
      return res.status(400).json({ error: 'filmId and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      console.log('❌ Invalid rating value:', rating);
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Проверяем подключение к базе данных
    if (mongoose.connection.readyState !== 1) {
      console.log('❌ Database not connected');
      return res.status(500).json({ error: 'Database not connected' });
    }

    // Проверяем, что модель доступна
    if (!FilmRatingModel) {
      console.log('❌ FilmRatingModel not available');
      return res.status(500).json({ error: 'FilmRatingModel not available' });
    }

    console.log('✅ All checks passed, proceeding with rating save...');

    // Ищем существующий рейтинг или создаем новый
    const existingRating = await FilmRatingModel.findOne({ 
      filmId: filmId, 
      userId: decoded.email 
    });

    if (existingRating) {
      // Обновляем существующий рейтинг
      existingRating.rating = rating;
      existingRating.updatedAt = new Date();
      await existingRating.save();
      console.log(`✅ Updated rating for film ${filmId} by user ${decoded.email}: ${rating}`);
    } else {
      // Создаем новый рейтинг
      const newRating = new FilmRatingModel({
        filmId,
        userId: decoded.email,
        rating,
        filmName
      });
      await newRating.save();
      console.log(`✅ Created new rating for film ${filmId} by user ${decoded.email}: ${rating}`);
    }

    res.json({ 
      success: true, 
      message: 'Rating saved successfully',
      filmId,
      rating 
    });

  } catch (error) {
    console.error('❌ Error saving film rating:', error);
    console.error('❌ Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    res.status(500).json({ 
      error: 'Error saving film rating',
      details: error.message 
    });
  }
});

// Получение рейтинга фильма пользователем
app.get('/film-rating/:filmId', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const { filmId } = req.params;

    const rating = await FilmRatingModel.findOne({ 
      filmId: parseInt(filmId), 
      userId: decoded.email 
    });

    res.json({ 
      filmId: parseInt(filmId),
      rating: rating ? rating.rating : 0,
      hasRated: !!rating
    });

  } catch (error) {
    console.error('❌ Error getting film rating:', error);
    res.status(500).json({ error: 'Error getting film rating' });
  }
});

// Получение всех рейтингов пользователя
app.get('/film-ratings', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    const ratings = await FilmRatingModel.find({ userId: decoded.email })
      .sort({ updatedAt: -1 });

    res.json({ ratings });

  } catch (error) {
    console.error('❌ Error getting user ratings:', error);
    res.status(500).json({ error: 'Error getting user ratings' });
  }
});

// Получение среднего рейтинга фильма
app.get('/film-rating-average/:filmId', async (req, res) => {
  try {
    const { filmId } = req.params;

    const result = await FilmRatingModel.aggregate([
      { $match: { filmId: parseInt(filmId) } },
      {
        $group: {
          _id: '$filmId',
          averageRating: { $avg: '$rating' },
          totalRatings: { $sum: 1 }
        }
      }
    ]);

    if (result.length === 0) {
      return res.json({ 
        filmId: parseInt(filmId),
        averageRating: 0,
        totalRatings: 0
      });
    }

    res.json({
      filmId: parseInt(filmId),
      averageRating: Math.round(result[0].averageRating * 10) / 10,
      totalRatings: result[0].totalRatings
    });

  } catch (error) {
    console.error('❌ Error getting average rating:', error);
    res.status(500).json({ error: 'Error getting average rating' });
  }
});

// ======= Запуск сервера =======
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});

const wss = new WebSocketServer({server});

const clients = new Map();

wss.on('connection', (ws) => {
  console.log('🔗 New WebSocket connection established');

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      switch (data.type) {
        case 'register': // Регистрация WebSocket-клиента
          {
            const { token } = data;

            if (!token) {
              return ws.send(JSON.stringify({ error: 'Token is required' }));
            }

            // Декодируем токен и сохраняем клиента
            const decoded = jwt.verify(token, JWT_SECRET);
            clients.set(decoded.email, ws);

            console.log(`🟢 User registered for WebSocket: ${decoded.email}`);
          }
          break;

        case 'message': // Получение сообщения
          {
            const { from, to, text } = data;

            // Ищем получателя
            const recipientWs = clients.get(to);
            if (!recipientWs) {
              return ws.send(JSON.stringify({ error: 'Recipient not found or offline' }));
            }

            // Отправляем сообщение получателю
            recipientWs.send(
              JSON.stringify({
                from,
                text,
              })
            );
          }
          break;

        default:
          ws.send(JSON.stringify({ error: 'Unknown action' }));
      }
    } catch (error) {
      console.error('Error handling WebSocket message:', error);
      ws.send(JSON.stringify({ error: 'Invalid message format' }));
    }
  });

  // Обработка отключения WebSocket
  ws.on('close', () => {
    console.log('❌ WebSocket connection closed');

    // Удаляем клиента из списка
    for (const [email, clientWs] of clients.entries()) {
      if (clientWs === ws) {
        clients.delete(email);
        console.log(`🔴 User disconnected: ${email}`);
      }
    }
  });
});


