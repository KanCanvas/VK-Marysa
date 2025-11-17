# Кинотеатр - React приложение

Простое приложение для просмотра фильмов с системой рейтингов.

## Функциональность

- 🎬 **Каталог фильмов** - просмотр списка фильмов
- ⭐ **Система рейтингов** - оценка фильмов от 1 до 5 звезд
- 🎭 **Жанры** - просмотр фильмов по жанрам
- 👤 **Профиль пользователя** - регистрация и авторизация
- 📊 **Статистика** - просмотр своих рейтингов

## Технологии

**Frontend:**
- React + TypeScript
- React Router
- React Simple Star Rating

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT авторизация

## Запуск

1. **Сервер:**
```bash
cd server
npm install
npm start
```

2. **Клиент:**
```bash
cd my-react-app
npm install
npm run dev
```

## Структура проекта

```
├── my-react-app/          # React приложение
│   ├── src/
│   │   ├── App.tsx        # Главный компонент
│   │   ├── InisTest.tsx   # Главная страница с фильмами
│   │   ├── Profile.tsx    # Профиль пользователя
│   │   ├── GenreComponent.tsx # Жанры фильмов
│   │   ├── FilmRating.tsx # Компонент рейтинга
│   │   ├── Login.tsx      # Авторизация
│   │   └── Register.tsx   # Регистрация
└── server/                # Backend
    ├── server.ts          # Express сервер
    ├── Models/            # Модели MongoDB
    └── db.js             # Подключение к БД
```

## API

- `POST /register` - регистрация
- `POST /login` - авторизация
- `GET /profile` - профиль пользователя
- `POST /film-rating` - сохранение рейтинга
- `GET /film-rating/:filmId` - рейтинг пользователя
- `GET /film-ratings` - все рейтинги пользователя
- `GET /film-rating-average/:filmId` - средний рейтинг фильма

