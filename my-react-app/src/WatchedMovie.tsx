import React from "react";
import { useState } from "react";

export const WatchedMovie: React.FC = () => {

    const [watchedFilm, setWatchedFilm] = useState<string[]>([]);
    const [count, setCount] = useState(0);

    const WatchedMovieGet = async () => {
        const token = localStorage.getItem("token");
        try{

            const response = await fetch("http://localhost:5000/watchedMovie", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });
            if(response.ok){
                const data = await response.json();
                console.log("Данные о просмотернных фильмов:", data.filmSrc);
                setWatchedFilm((data.filmSrc ?? []).map((d: { filmSrc: string }) => d.filmSrc));
            }
        } catch{
            console.log("Error");
        }
    }
    return(
        <div>
             <button
             onClick={() => WatchedMovieGet()}
             style={{
                padding: "14px 28px",
                margin: 0,
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                background: "linear-gradient(135deg, #f44336 0%, #e53935 100%)",
                color: "white",
                fontSize: "16px",
                fontWeight: 600,
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(244, 67, 54, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(244, 67, 54, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(244, 67, 54, 0.3)";
              }}>Просмотренные фильмы</button>
            <button onClick={() => setCount(count + 1)}>Click</button>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px", marginTop: "16px" }}>
              {watchedFilm.map((src) => (
                <div
                  key={src}
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    background: "#fff",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.18)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                  }}
                >
                  <img src={src} style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }} />
                </div>
              ))}
            </div>
        </div>
    )
}