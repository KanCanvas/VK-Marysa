import React from "react";

export const FilmFov: React.FC = () => {
    const favoritess = JSON.parse(localStorage.getItem("favorites") || "[]");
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
                {favoritess.map((films: { filmId: string }) => 
                    <li 
                        key={films.filmId}
                        style={{
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(100, 181, 246, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
                        }}
                    >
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
                )}
            </ul>
        </div>
    )
}