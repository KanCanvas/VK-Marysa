import React, {useState} from "react";
import { getPosterSrc } from "./posterUtils";

interface Film {
    filmId?: string | number;
    id?: string | number;
    poster?: string;
}

// Компонент для получение фильмов в базе данных
export const FilmFavoritesGet: React.FC = () => {

    const [favorites, setFavorites] = useState<Film[]>([]);

    const handleFilmFavoritesGet = async () => {
        const token = localStorage.getItem("token");
        try{
            const response = await fetch("http://localhost:5000/favorites", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` // отправляем токен для проверки на сервере
                  }

            })

            if(response.ok){
                const data = await response.json();
                setFavorites(data.favorites || []);
            }
        } catch(err) {
            console.error("Error fetching favorites:", err);
            return [];
        }
    }
    return(
        <div>
            <button onClick={() => handleFilmFavoritesGet()}>Загрузить избранное</button>
            <ul>
                {favorites.map(film => {
                    const posterSrc = film.poster?.trim() || getPosterSrc(film.filmId ?? film.id ?? "");
                    return (
                    <li key={String(film.id ?? film.filmId ?? Math.random())}>
                         <img src={posterSrc || undefined} />
                    </li>
                )})}
            </ul>
        </div>
    )
}