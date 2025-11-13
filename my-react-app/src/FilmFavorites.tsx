import React, { useState } from "react";
import { useStore } from "./store/useStore";

type Props = {
    filmId: string
}

export const FilmFavorites: React.FC<Props> = ({filmId}) => {
    const [isLoading, setIsLoading] = useState(false);
    const { favorites, setFavorites, addFavorite } = useStore();
    

    const handleFavoritesSubmit = async () => {
        try{
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:5000/favorites", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,

                },
                body: JSON.stringify({ filmId }),
            })
            if(response.ok){
               console.log("Succes");
            }
        } finally {
            setIsLoading(false);
        }
    }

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
        <div style={{ marginTop: '10px' }}>
            <button 
                onClick={async () => {
                    await handleFavoritesSubmit();
                    handleFilmFavoritesGet();
                }} 
                disabled={isLoading}
                style={{
                    padding: '10px 20px',
                    background: isLoading 
                        ? 'rgba(255, 107, 107, 0.5)' 
                        : 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: 600,
                    transition: 'all 0.3s ease',
                    boxShadow: isLoading 
                        ? 'none' 
                        : '0 4px 15px rgba(255, 107, 107, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                    if (!isLoading) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.5)';
                    }
                }}
                onMouseLeave={(e) => {
                    if (!isLoading) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
                    }
                }}
            >
                <span style={{ fontSize: '18px' }}>❤️</span>
                <span>{isLoading ? 'Сохранение...' : 'В избранное'}</span>
            </button>
        </div>
    )
}