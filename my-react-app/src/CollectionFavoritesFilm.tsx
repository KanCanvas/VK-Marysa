import React, { useState } from 'react';

export const CollectionFavoritesFilm: React.FC = () => {
    const favoritess = JSON.parse(localStorage.getItem("favorites") || "[]");
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [trueFalse, setTrueFalse] = useState(true);

    const handleFilmFavoritesGet = async () => {
        const token = localStorage.getItem("token");
        try{
            const response = await fetch("http://localhost:5000/favorites", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` // отправляем токен для проверки на сервере
                  }
    
            });
    
            if(response.ok){
              const data = await response.json();
              const fetchedFavorites = data.favorites || [];
              
              // Сохраняем сразу после получения
              localStorage.setItem("favorites", JSON.stringify(fetchedFavorites));
              localStorage.setItem("filmList", JSON.stringify(fetchedFavorites));

              setTrueFalse(true);
              
              return fetchedFavorites;
            }
            return [];
        } catch(err) {
            console.error("Error fetching favorites:", err);
            return [];
        }
    }

    const handleSubmitDeleteFilm = async (filmID: string | number) => {
        const token = localStorage.getItem("token");
        
        try{
            const response = await fetch(`http://localhost:5000/favorites/${filmID}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                }
            });

            if(response.ok){
                setTrueFalse(false);
                handleFilmFavoritesGet();
            }
        } catch(err){
            console.error("Error", err);
        }
    }

    return (
        <div style={{ 
            marginBottom: '20px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
            <h3 style={{ 
                marginBottom: '16px', 
                color: '#fff',
                fontSize: '20px',
                fontWeight: 600,
                textAlign: 'center'
            }}>
                {favoritess.length > 0 ? 'Избранные фильмы' : 'Нет избранных фильмов'}
            </h3>
            <ul style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                justifyContent: 'center'
            }}>
                {trueFalse? favoritess.map((films: { filmId: string }) => {
                    const isHovered = hoveredId === films.filmId;

                    return (
                        <li 
                            key={films.filmId}
                            style={{
                                borderRadius: '12px',
                                overflow: 'hidden',
                                boxShadow: isHovered
                                    ? '0 8px 20px rgba(100, 181, 246, 0.4)'
                                    : '0 4px 12px rgba(0, 0, 0, 0.3)',
                                transform: isHovered
                                    ? 'translateY(-5px) scale(1.05)'
                                    : 'translateY(0) scale(1)',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={() => setHoveredId(films.filmId)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {isHovered && (
                                <div  
                                    onClick={() => {
                                        handleSubmitDeleteFilm(films.filmId);
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: '8px',
                                        right: '8px',
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        background: '#ffffff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span
                                        style={{
                                            color: '#000000',
                                            fontSize: '18px',
                                            lineHeight: 1,
                                            fontWeight: 700
                                        }}
                                    >
                                        ×
                                    </span>
                                </div>
                            )}
                            <img 
                                src={`/src/IMG/genre${films.filmId}.png `}
                                style={{
                                    width: '120px',
                                    height: '160px',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                                alt={`Film ${films.filmId}`}
                            />
                        </li>
                    );
                }): "Загрузка..."}
                
            </ul>
        </div>
    )
}