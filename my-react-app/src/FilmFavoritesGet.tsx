import React, {useState} from "react";

interface Film {
    filmId: string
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
                {favorites.map(film => 
                    <li key={film.filmId}>
                         <img src={`/src/IMG/genre${film.filmId}.png `} />
                    </li>
                )}
            </ul>
        </div>
    )
}