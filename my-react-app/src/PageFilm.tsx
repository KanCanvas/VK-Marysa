import React from "react";
import { getPosterSrc } from "./posterUtils";

export const PageFilm: React.FC = () => {
    //URL Полученные с ответа бэка после запроса к нему
    const url = localStorage.getItem("URL");
    const normalizedUrl = url?.trim() || "";
    const storedFilmIdRaw = localStorage.getItem("FILM_ID");
    const filmIdFromStorage = (() => {
        if (!storedFilmIdRaw) return undefined;
        const parsed = Number(storedFilmIdRaw);
        return Number.isFinite(parsed) ? parsed : undefined;
    })();
    const filmIdFromUrl = (() => {
        const match = url?.match(/(\d+)(?!.*\d)/); // последняя группа цифр в строке
        return match ? Number(match[1]) : undefined;
    })();
    const filmId = filmIdFromStorage ?? filmIdFromUrl;
    const posterSrc = normalizedUrl || (filmId !== undefined ? getPosterSrc(filmId) : "");

    // FilmName Полученный с ответа бэка после запроса к нему
    const filmname = localStorage.getItem("DataFilmName");

    const handleFavoritesSubmit = async () => {
        if (filmId === undefined || Number.isNaN(filmId)) {
            console.warn("filmId is invalid", filmId);
            return;
        }
        if (!posterSrc) {
            console.warn("posterSrc is missing");
        }
        try{
            const token: string | null = localStorage.getItem("token");
            const response: Response = await fetch("http://localhost:5000/favorites", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,

                },
                body: JSON.stringify({
                    filmId,
                    poster: posterSrc,
                    name: filmname?.trim() || undefined,
                }),
            })
            if(response.ok){
                console.log("Succes");
            } else {
                const text = await response.text();
                console.error("Favorites error:", response.status, text);
            }
        } catch (e) {
            console.error("Request failed", e);
        } finally {
            console.log("finally")
        }
    }

    // Доравботать данный массив для описание фильмов для каждого индивидуально
    const arraydescriptionFilm = ["1", "2", "Увлекательные приключения самого известного сыщика всех времен"];

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a 0%, #111827 40%, #0b1220 100%)",
            color: "#e5e7eb",
            padding: "24px 16px",
            boxSizing: "border-box"
        }}>
            <div style={{
                maxWidth: 1280,
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "360px 1fr",
                gap: 24,
            }}>
                {/* Poster */}
                <div style={{ position: "relative" }}>
                    <div style={{
                        position: "absolute",
                        inset: -12,
                        background: "radial-gradient(60% 60% at 50% 50%, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 70%)",
                        filter: "blur(8px)",
                        zIndex: 0,
                        pointerEvents: "none"
                    }} />
                    <div style={{
                        position: "relative",
                        zIndex: 1,
                        borderRadius: 16,
                        overflow: "hidden",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.45)"
                    }}>
                        <img
                            src={posterSrc || undefined}
                            alt="Постер фильма"
                            style={{ display: "block", width: "100%", height: "auto" }}
                        />
                    </div>

                    {/* Quick actions under poster */}
                    <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                        <button style={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 10,
                            background: "#2563eb",
                            color: "white",
                            border: 0,
                            borderRadius: 12,
                            padding: "12px 16px",
                            cursor: "pointer"
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 5v14l11-7-11-7z" fill="currentColor" />
                            </svg>
                            Смотреть трейлер
                        </button>
                        <button
                            onClick={() => {
                                handleFavoritesSubmit();
                            }}>
                            Избранное
                        </button>
                    </div>
                </div>

                {/* Details */}
                <div>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                        <div>
                            <h1 style={{ margin: 0, fontSize: 36, lineHeight: 1.2, color: "#f9fafb" }}>{filmname}</h1>
                            <p style={{ margin: "8px 0 0", color: "#9ca3af" }}>Оригинальное название • 2025 • 2ч 10м</p>
                        </div>
                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            background: "#111827",
                            padding: "10px 14px",
                            borderRadius: 12,
                            border: "1px solid rgba(255,255,255,0.06)"
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#fbbf24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                            </svg>
                            <span style={{ fontWeight: 700, color: "#fbbf24" }}>8.7</span>
                            <span style={{ color: "#9ca3af" }}>/ 10</span>
                        </div>
                    </div>

                    {/* Meta chips */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
                        {[
                            "Боевик",
                            "Фантастика",
                            "Приключения",
                            "16+",
                            "IMAX",
                        ].map((chip) => (
                            <span key={chip} style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                background: "#0b1220",
                                border: "1px solid rgba(255,255,255,0.06)",
                                color: "#cbd5e1",
                                padding: "8px 12px",
                                borderRadius: 999
                            }}>
                                {chip}
                            </span>
                        ))}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            background: "#10b981",
                            color: "#052e2b",
                            border: 0,
                            borderRadius: 12,
                            padding: "12px 16px",
                            fontWeight: 700,
                            cursor: "pointer"
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 5v14m7-7H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            Добавить в список
                        </button>
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            background: "#1f2937",
                            color: "#e5e7eb",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: 12,
                            padding: "12px 16px",
                            cursor: "pointer"
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            Поделиться
                        </button>
                    </div>

                    {/* Description */}
                    <div style={{
                        marginTop: 20,
                        background: "#0b1220",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 16,
                        padding: 16
                    }}>
                        <h2 style={{ margin: 0, marginBottom: 8, fontSize: 18, color: "#f3f4f6" }}>Описание</h2>
                        <p style={{ margin: 0, color: "#9ca3af", lineHeight: 1.7 }}>
                            {arraydescriptionFilm[Number(filmId) - 1]}
                        </p>
                    </div>

                    {/* Cast */}
                    <div style={{ marginTop: 20 }}>
                        <h2 style={{ margin: 0, marginBottom: 12, fontSize: 18, color: "#f3f4f6" }}>В ролях</h2>
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            {["Актёр 1", "Актриса 2", "Актёр 3", "Актриса 4"].map((name) => (
                                <div key={name} style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    background: "#0b1220",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    padding: "10px 12px",
                                    borderRadius: 12
                                }}>
                                    <div style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: "50%",
                                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)"
                                    }} />
                                    <span style={{ color: "#cbd5e1" }}>{name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Gallery */}
                    <div style={{ marginTop: 20 }}>
                        <h2 style={{ margin: 0, marginBottom: 12, fontSize: 18, color: "#f3f4f6" }}>Кадры</h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                            {Array.from({ length: 8 }).map((_, idx) => (
                                <div key={idx} style={{
                                    width: "100%",
                                    aspectRatio: "16 / 9",
                                    background: "#111827",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    borderRadius: 12
                                }} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}