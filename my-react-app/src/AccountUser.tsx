import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getPosterSrc } from "./posterUtils";

type FavoriteFilm = {
    id?: string | number;
    filmId?: string | number;
    poster?: string;
    name?: string;
};

export const AccountUser: React.FC = () => {
    const navigate = useNavigate();
    const [favorites, setFavorites] = useState<FavoriteFilm[]>(() =>
        JSON.parse(localStorage.getItem("favorites") || "[]")
    );
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const userName = useMemo(() => {
        const storedName = localStorage.getItem("userDataName");
        return storedName && storedName.trim() !== "" ? storedName : "Гость";
    }, []);

    const resolvePosterSrc = (film: FavoriteFilm) => {
        if (film.poster && film.poster.trim() !== "") {
            return film.poster.trim();
        }
        const id = film.filmId ?? film.id;
        if (id !== undefined) {
            return getPosterSrc(id);
        }
        return "";
    };

    const fetchFavorites = useCallback(async () => {
        setIsLoading(true);
        const token = localStorage.getItem("token");
        try {
            const response = await fetch("http://localhost:5000/favorites", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                const fetchedFavorites: FavoriteFilm[] = data.favorites || [];
                localStorage.setItem("favorites", JSON.stringify(fetchedFavorites));
                setFavorites(fetchedFavorites);
            }
        } catch (err) {
            console.error("Error fetching favorites:", err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFavorites();
    }, [fetchFavorites]);

    const handleDeleteFavorite = async (filmId: string | number | undefined) => {
        if (!filmId) return;
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://localhost:5000/favorites/${filmId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.ok) {
                fetchFavorites();
            }
        } catch (err) {
            console.error("Error deleting favorite", err);
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0e1c2a",
                backgroundAttachment: "fixed",
                padding: "0",
                boxSizing: "border-box",
                position: "relative",
                color: "#fff",
            }}
        >
            <header
                style={{
                    width: "100%",
                    padding: "24px 48px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "32px",
                    flexWrap: "wrap",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                    <img
                        src="/src/IMG/маруся white.png"
                        alt="Логотип"
                        style={{ width: "120px", height: "auto", cursor: "pointer" }}
                        onClick={() => navigate("/profile")}
                    />

                    <nav style={{ display: "flex", gap: "28px", alignItems: "center" }}>
                        <Link
                            to="/profile"
                            style={{
                                color: "#fff",
                                textDecoration: "none",
                                fontSize: "16px",
                                fontWeight: 500,
                                transition: "opacity 0.3s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                        >
                            Главная
                        </Link>
                        <Link
                            to="/profile/genre"
                            style={{
                                color: "#fff",
                                textDecoration: "none",
                                fontSize: "16px",
                                fontWeight: 500,
                                transition: "opacity 0.3s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                        >
                            Жанры
                        </Link>
                    </nav>
                </div>

                <div
                    style={{
                        flex: 1,
                        maxWidth: "420px",
                        minWidth: "240px",
                        position: "relative",
                    }}
                >
                    <span
                        style={{
                            position: "absolute",
                            left: "14px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "18px",
                        }}
                    >
                        🔍
                    </span>
                    <input
                        placeholder="Поиск"
                        style={{
                            width: "100%",
                            padding: "12px 18px 12px 44px",
                            background: "rgba(255, 255, 255, 0.08)",
                            border: "none",
                            borderRadius: "10px",
                            color: "#fff",
                            fontSize: "15px",
                            outline: "none",
                        }}
                    />
                </div>

                <div>
                    {userName}
                </div>
            </header>

            <main style={{ maxWidth: "1500px", margin: "0 auto", padding: "0 48px 60px" }}>
                <section style={{ marginBottom: "32px" }}>
                    <h1
                        style={{
                            fontSize: "42px",
                            margin: "0 0 8px 0",
                            fontWeight: 700,
                            color: "#f1f5f9",
                        }}
                    >
                        Мой аккаунт
                    </h1>
                    <div style={{ display: "flex", gap: "20px", marginTop: "24px", flexWrap: "wrap" }}>
                        <button
                            style={{
                                background: "transparent",
                                color: "#fff",
                                border: "none",
                                fontSize: "18px",
                                fontWeight: 600,
                                position: "relative",
                                padding: "0 4px 8px 4px",
                                cursor: "pointer",
                            }}
                        >
                            ❤ Избранные фильмы
                            <span
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: "3px",
                                    background: "linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)",
                                    borderRadius: "999px",
                                }}
                            />
                        </button>
                        <button
                            style={{
                                background: "transparent",
                                color: "rgba(255,255,255,0.6)",
                                border: "none",
                                fontSize: "18px",
                                fontWeight: 600,
                                paddingBottom: "8px",
                                cursor: "pointer",
                            }}
                        >
                            👤 Настройка аккаунта
                        </button>
                    </div>
                </section>

                <section>
                    {isLoading ? (
                        <p style={{ color: "#94a3b8", fontSize: "18px" }}>Загрузка избранных фильмов...</p>
                    ) : favorites.length === 0 ? (
                        <p style={{ color: "#94a3b8", fontSize: "18px" }}>У вас пока нет избранных фильмов.</p>
                    ) : (
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "grid",
                                gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                                gap: "28px",
                            }}
                        >
                            {favorites.map((film) => {
                                const uniqueId = String(film.filmId ?? film.id ?? Math.random());
                                const posterSrc = resolvePosterSrc(film);
                                return (
                                    <li
                                        key={uniqueId}
                                        style={{
                                            position: "relative",
                                            borderRadius: "28px",
                                            overflow: "hidden",
                                            background: hoveredCard === uniqueId ? "rgba(255,255,255,0.03)" : "transparent",
                                            boxShadow: hoveredCard === uniqueId ? "0 8px 25px rgba(0,0,0,0.45)" : "none",
                                            transform: hoveredCard === uniqueId ? "translateY(-4px)" : "translateY(0)",
                                            transition: "all 0.3s ease",
                                            cursor: "pointer",
                                            padding: "32px 28px 20px",
                                            textAlign: "center",
                                        }}
                                        onMouseEnter={() => setHoveredCard(uniqueId)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                    >
                                        {hoveredCard === uniqueId && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteFavorite(film.filmId ?? film.id);
                                                }}
                                                style={{
                                                    position: "absolute",
                                                top: "18px",
                                                right: "18px",
                                                width: "38px",
                                                height: "38px",
                                                    borderRadius: "50%",
                                                    border: "none",
                                                background: "rgba(15, 23, 42, 0.75)",
                                                color: "#fff",
                                                    fontSize: "20px",
                                                    lineHeight: 1,
                                                    cursor: "pointer",
                                                boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
                                                }}
                                            >
                                                ×
                                            </button>
                                        )}
                                        <img
                                            src={posterSrc || undefined}
                                            alt={film.name || "Избранный фильм"}
                                            style={{
                                                width: "100%",
                                                height: "340px",
                                                objectFit: "cover",
                                                display: "block",
                                            }}
                                        />
                                        <div
                                            style={{ marginTop: "18px" }}
                                        >
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>
            </main>
        </div>
    );
};