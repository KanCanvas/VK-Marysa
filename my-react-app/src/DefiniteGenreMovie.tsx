import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getPosterSrc } from "./posterUtils";

type GenreFilm = {
    src: string;
    name: string,
    id: number;
  }

export const DefiniteGenreMovie: React.FC = () => {

    const navigate = useNavigate();
    const [genreFilm, setGenreFilm] = useState<GenreFilm[]>([]);

    useEffect(() => {
        const updateArr: GenreFilm[] = [];
        
        const ArrNameFilm = [
            { id: 1, name: "Беспринципные" },
            { id: 2, name: "Воздух" },
            { id: 3, name: "Лед 3" },
            { id: 4, name: "Внутри убийцы" },
            { id: 5, name: "Папины дочки" },
            { id: 6, name: "Холоп" },
            { id: 7, name: "Три богатыря и Пуп земли" },
            { id: 8, name: "Инспектор Гаврилов" },
            { id: 9, name: "Шифр" },
            { id: 10, name: "Командир" },
        ];

        for(let i = 1; i <= 10; i++){
            const filmName = ArrNameFilm.find((filmname) => filmname.id === i);
            if(filmName){
                updateArr.push({src: getPosterSrc(i), name: filmName.name, id: filmName.id})
            }
        }
        setGenreFilm(updateArr);
        
    }, []);

    const sendWatchedMovie= async (filmSrc: string) => {
        try{
          const token = localStorage.getItem("token");
          const response = await fetch("http://localhost:5000/watchedMovie", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
      
          },
          body: JSON.stringify({
            filmSrc: filmSrc.trim()
          })
          });
      
          if(response.ok){
            console.log("GOOD")
          }
        }catch{
          console.log("Ошибка")
        }
      }
      
      const handleNameFilmPost = async (filmname: string) => {
        try{
          const token = localStorage.getItem("token");
          const response = await fetch("http://localhost:5000/NameFilm", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              namefilm: filmname.trim()
            })
          });
          if(response.ok){
            console.log("Succes");
          }
        } catch(err){
          console.log("Ошибка при отправки запроса", err);
        }
      };
      
      const handleNameFilmGet = async (namefilm: string) => {
        try{
          const token = localStorage.getItem("token");
          const response = await fetch(`http://localhost:5000/NameFilm/${namefilm.trim()}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });
      
          if(response.ok){
            const data = await response.json();
      
            const filmsName = data.film;
      
            localStorage.setItem("DataFilmName", filmsName[0].filmname);
          } else {
            console.error("Ошибка при ответе сервера", response.status);
          }
        }catch(err){
          console.log("Ошибка при запросе данных", err);
        }
      } 

    return(
        <div style={{
            minHeight: '100vh',
            background: '#0e1c2a',
            backgroundAttachment: 'fixed',
            padding: '0',
            boxSizing: 'border-box',
            position: 'relative'
        }}>
            {/* Header */}
            <header style={{
                width: '100%',
                maxWidth: '1920px',
                margin: '0 auto',
                padding: '20px 40px',
                background: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '40px',
                flexWrap: 'wrap'
            }}>
                {/* Logo and Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flexShrink: 0 }}>
                    <img 
                        src='/src/IMG/маруся white.png'  
                        alt='Логотип' 
                        style={{ 
                            width: '120px',  
                            height: 'auto', 
                            cursor: 'pointer',
                            flexShrink: 0
                        }}
                        onClick={() => navigate("/profile")}
                    />
                    
                    {/* Navigation Links */}
                    <nav style={{ display: 'flex', gap: '32px', alignItems: 'center', position: 'relative' }}>
                        <Link 
                            to="/profile"
                            style={{
                                color: '#fff',
                                textDecoration: 'none',
                                fontSize: '16px',
                                fontWeight: 500,
                                transition: 'opacity 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            Главная
                        </Link>
                        <Link 
                            to="/profile/genre"
                            style={{
                                color: '#fff',
                                textDecoration: 'none',
                                fontSize: '16px',
                                fontWeight: 500,
                                borderBottom: '2px solid #9c27b0',
                                paddingBottom: '4px',
                                transition: 'opacity 0.3s ease',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            Жанры
                        </Link>
                    </nav>
                </div>

                {/* Search */}
                <div style={{ 
                    flex: '1', 
                    maxWidth: '400px', 
                    minWidth: '250px',
                    position: 'relative'
                }}>
                    <div style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontSize: '18px'
                    }}>
                        🔍
                    </div>
                    <input 
                        placeholder="Поиск" 
                        style={{
                            width: '100%', 
                            padding: '12px 18px 12px 40px', 
                            fontSize: '15px', 
                            border: 'none', 
                            borderRadius: '8px', 
                            outline: 'none',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: '#fff',
                            transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        }}
                    />
                </div>

                {/* Login Button */}
                {localStorage.getItem("userDataName")? 
                <div
                onClick={() => {
                navigate("/account");  
                }}
                >
                {localStorage.getItem("userDataName")}
            </div>
            :<button
                onClick={() => navigate("/login")}
                style={{
                padding: "10px 24px",
                margin: 0,
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                background: "rgba(255, 255, 255, 0.1)",
                color: "white",
                fontSize: "14px",
                fontWeight: 500,
                transition: "all 0.3s ease",
                flexShrink: 0
                }}
                onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                }}
                onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                }}
            >
                Войти
            </button>}
            </header>

            {/* Main Content */}
            <div style={{ 
                width: '100%', 
                maxWidth: '1920px',
                margin: '0 auto', 
                padding: '40px 60px', 
                boxSizing: 'border-box', 
                overflow: 'visible' 
            }}>
                {/* Category Title with Back Arrow */}
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '16px', 
                    marginBottom: '40px' 
                }}>
                    <button
                        onClick={() => navigate("/profile/genre")}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#fff',
                            fontSize: '24px',
                            padding: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease',
                            borderRadius: '8px'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                            e.currentTarget.style.transform = 'translateX(-3px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        ←
                    </button>
                    <h1 style={{ 
                        margin: 0,
                        color: '#fff',
                        fontSize: 'clamp(28px, 4vw, 36px)',
                        fontWeight: 600,
                        background: 'none',
                        WebkitBackgroundClip: 'unset',
                        WebkitTextFillColor: '#fff',
                        backgroundClip: 'unset'
                    }}>
                        {localStorage.getItem("NameGenre")}
                    </h1>
                </div>

                {/* Movies Grid */}
                <ul style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "24px",
                    listStyle: "none",
                    padding: "0",
                    marginBottom: "40px",
                    width: "100%"
                }}>
                    {genreFilm.map((genre, id) =>(
                        <li key={id}
                        style={{
                            background: "transparent",
                            borderRadius: "12px",
                            overflow: "hidden",
                            textAlign: "center",
                            transition: "all 0.3s ease",
                            cursor: "pointer",
                            width: "100%"
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-5px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                          }}>
                            <img 
                            onClick={async () => {
                                sendWatchedMovie(String(genre.src).trim());
                                localStorage.setItem("URL", String(genre.src).trim());
                                localStorage.setItem("FILM_ID", String(genre.id));
                                await handleNameFilmPost(String(genre.name).trim());
                                await handleNameFilmGet(String(genre.name).trim());
                                navigate("/pagefilm");
                            }}
                            src={genre.src}
                            style={{
                                width: "100%",
                                height: "450px",
                                objectFit: "cover",
                                display: "block",
                                borderRadius: "12px"
                              }}/>
                        </li>
                    ))}
                </ul>

                {/* Show More Button */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginTop: '40px',
                    marginBottom: '60px'
                }}>
                    <button
                        style={{
                            padding: "14px 32px",
                            borderRadius: "12px",
                            border: "none",
                            cursor: "pointer",
                            background: "linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)",
                            color: "white",
                            fontSize: "16px",
                            fontWeight: 600,
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(100, 181, 246, 0.3)"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 6px 20px rgba(100, 181, 246, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "0 4px 15px rgba(100, 181, 246, 0.3)";
                        }}
                    >
                        Показать еще
                    </button>
                </div>
            </div>

            {/* Footer with Social Icons */}
            <footer style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                zIndex: 100
            }}>
                {/* VK Icon */}
                <a 
                    href="https://vk.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '20px',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease',
                        backdropFilter: 'blur(10px)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'scale(1)';
                    }}
                >
                    VK
                </a>
                
                {/* Telegram Icon */}
                <a 
                    href="https://telegram.org" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '20px',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease',
                        backdropFilter: 'blur(10px)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'scale(1)';
                    }}
                >
                    TG
                </a>
            </footer>
        </div>
    )
}