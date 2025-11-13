import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {useInView} from 'react-intersection-observer';
import FilmRating from './FilmRating';
import { FilmFavorites } from "./FilmFavorites";
import { useStore } from "./store/useStore";

type UserProfile = {
  name: string;
  email: string;
}

type GenreFilm = {
  src: string;
  name: string;
  id: number;
  rating: number;
}


export const GenreComponent: React.FC = () => {
  
  const { setFavorites } = useStore();

  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [genreFilm, setGenreFilm] = useState<GenreFilm[]>([]);
  const [genreView, setGenreView] = useState<GenreFilm[]>([]);
  const {ref, inView} = useInView({
    triggerOnce: false,
    threshold: 0.5,
  });
  const [state, setState] = useState<boolean>(false);
  const [onInput, setOnInput] = useState("");


  const filterGenre = genreFilm.filter(filmG => filmG.name.toLowerCase().includes(onInput.toLowerCase()));


  useEffect(() => { 
    const updateArr: GenreFilm[] = [];
    const ArrNameFilm = [
      { id: 1, name: "Драма", rating: 5 },
      { id: 2, name: "Комедия", rating: 4 },
      { id: 3, name: "Детектив", rating: 4 },
      { id: 4, name: "Семейное", rating: 5 },
      { id: 5, name: "Историческое", rating: 4 },
      { id: 6, name: "Триллер", rating: 5 },
      { id: 7, name: "Фантастика", rating: 4 },
      { id: 8, name: "Приключение", rating: 5 },
    ];
    for(let i = 1; i <= 8; i++){
      const filmName = ArrNameFilm.find((filmname) => filmname.id === i)
      if(filmName){
        updateArr.push({src: `/src/IMG/genre${i}.png`, name: filmName.name, id: filmName.id, rating: filmName.rating})
      }
    }
    setGenreFilm(updateArr);
  }, []);

  useEffect(() => { 
      const updateArr: GenreFilm[] = [];
      const ArrNameFilm = [
        { id: 1, name: "Драма", rating: 5 },
        { id: 2, name: "Комедия", rating: 4 },
        { id: 3, name: "Детектив", rating: 4 },
        { id: 4, name: "Семейное", rating: 5 },
        { id: 5, name: "Историческое", rating: 4 },
        { id: 6, name: "Триллер", rating: 5 },
        { id: 7, name: "Фантастика", rating: 4 },
        { id: 8, name: "Приключение", rating: 5 },
      ];
      for(let i = 1; i <= 8; i++){
        const filmName = ArrNameFilm.find((filmname) => filmname.id === i)
        if(filmName){
        updateArr.push({src: `/src/IMG/genre${i}.png`, name: filmName.name, id: filmName.id, rating: filmName.rating})
      }}
      setGenreView(updateArr);
  }, []);

  useEffect(() => {
    if(inView){
      const timer = setTimeout(() => {
        setState(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  const goToHome = () => navigate("/profile");                                                 

  useEffect(() => {

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No token found, please login.");
          return;
        }

        const response = await fetch("http://localhost:5000/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data: UserProfile = await response.json();
        setUserData(data); // Сохраняем имя и email пользователя

      } catch (err) {
        console.error("Failed to fetch profile:", err);
        setError("Failed to fetch profile");
      }
    };

    fetchProfile();
  }, [location.state]);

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
          const fetchedFavorites = data.favorites || [];
          setFavorites(fetchedFavorites);
          
          // Сохраняем сразу после получения
          localStorage.setItem("favorites", JSON.stringify(fetchedFavorites));
          localStorage.setItem("filmList", JSON.stringify(fetchedFavorites));
          
          return fetchedFavorites;
        }
        return [];
    } catch(err) {
        console.error("Error fetching favorites:", err);
        return [];
    }
}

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

  const funcTargetInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setOnInput(value);
    console.log(onInput);
  };

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!userData) {
    return <p>Loading...</p>;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0d1a28 0%, #1a2f3d 100%)',
      backgroundAttachment: 'fixed',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <header style={{
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto 40px',
        padding: '20px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        {/* Logo */}
        <img 
          src='/src/IMG/маруся white.png'  
          alt='Логотип' 
          style={{ 
            width: '120px',  
            height: 'auto', 
            cursor: 'pointer',
            filter: 'drop-shadow(0 4px 12px rgba(100, 181, 246, 0.3))',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />

        {/* Search */}
        <div style={{ flex: '1', maxWidth: '500px', minWidth: '250px' }}>
          <input 
            placeholder="Поиск жанров..." 
            value={onInput} 
            onChange={funcTargetInput}
            style={{
              width: '100%', 
              padding: '12px 18px', 
              fontSize: '15px', 
              border: '2px solid rgba(255, 255, 255, 0.1)', 
              borderRadius: '12px', 
              outline: 'none',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#fff',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#64b5f6';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(100, 181, 246, 0.2), 0 4px 15px rgba(0, 0, 0, 0.2)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
          />
        </div>

        {/* Buttons */}
        <div style={{ 
          display: "flex",
          gap: "12px",
          flexWrap: "wrap"
        }}>
          <button
            onClick={async () => {
              await handleFilmFavoritesGet();
              navigate("/collection");
            }}
            style={{
              padding: "12px 24px",
              margin: 0,
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(74, 144, 226, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(74, 144, 226, 0.4)";
              e.currentTarget.style.background = "linear-gradient(135deg, #5ba0f2 0%, #4087cd 100%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(74, 144, 226, 0.3)";
              e.currentTarget.style.background = "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)";
            }}
          >
            Мои избранные
          </button>
          <button
            onClick={goToHome}
            style={{
              padding: "12px 24px",
              margin: 0,
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(74, 144, 226, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(74, 144, 226, 0.4)";
              e.currentTarget.style.background = "linear-gradient(135deg, #5ba0f2 0%, #4087cd 100%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(74, 144, 226, 0.3)";
              e.currentTarget.style.background = "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)";
            }}
          >
            Главная
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: "40px", textAlign: "center" }}>
          <h1 style={{ 
            marginBottom: "40px",
            background: "linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700
          }}>
            Жанры фильмов
          </h1>
        </div>
      
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "28px",
            listStyle: "none",
            padding: "0",
            marginBottom: "40px",
            width: "100%",
          }}
        >
  {filterGenre.map((genre, id) => (
    <li
      key={id}
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
        textAlign: "center",
        transition: "all 0.3s ease",
        width: "100%",
        backdropFilter: "blur(10px)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(100, 181, 246, 0.4)";
        e.currentTarget.style.borderColor = "rgba(100, 181, 246, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.3)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
      }}
    >
      <img
      onClick={async () => {
        sendWatchedMovie(String(genre.src).trim());
        localStorage.setItem("URL", String(genre.src));
        await handleNameFilmPost(String(genre.name).trim());
        await handleNameFilmGet(String(genre.name).trim());
        navigate("/pagefilm");
      }}
        src={genre.src}
        alt={`Genre ${id}`}
        style={{
          width: "100%",
          height: "320px",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div style={{ padding: '20px', textAlign: 'center', background: "rgba(0, 0, 0, 0.2)" }}>
        <h3 style={{ 
          fontSize: '20px', 
          margin: '0 0 12px 0', 
          color: '#fff',
          fontWeight: 600
        }}>
          {genre.name}
        </h3>
        <div style={{ marginTop: '12px', marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
          <FilmRating 
            filmId={genre.id}
            initialRating={genre.rating}
            size={18}
          />
        </div>
        <FilmFavorites filmId={String(genre.id)}></FilmFavorites>
      </div>
    </li>
  ))}
</ul>
        {state && <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "28px",
            listStyle: "none",
            padding: "0",
            marginBottom: "40px",
            width: "100%",
          }}
        >
{genreView.map((genre, id) => (
    <li
      key={id}
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
        textAlign: "center",
        transition: "all 0.3s ease",
        width: "100%",
        backdropFilter: "blur(10px)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(100, 181, 246, 0.4)";
        e.currentTarget.style.borderColor = "rgba(100, 181, 246, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.3)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
      }}
    >
      <img
        src={genre.src}
        alt={`Genre ${id}`}
        style={{
          width: "100%",
          height: "320px",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div style={{ padding: '20px', textAlign: 'center', background: "rgba(0, 0, 0, 0.2)" }}>
        <h3 style={{ 
          fontSize: '20px', 
          margin: '0 0 12px 0', 
          color: '#fff',
          fontWeight: 600
        }}>
          {genre.name}
        </h3>
        <div style={{ marginTop: '12px' }}>
          <FilmRating 
            filmId={genre.id}
            initialRating={genre.rating}
            size={18}
          />
        </div>
      </div>
    </li>
  ))}
  <div
        ref={ref}
      >
      </div>
</ul>}

        <div ref={ref} style={{ height: "200px", marginTop: "40px" }}></div>
      </div>
    </div>
  );
};

export default GenreComponent;
