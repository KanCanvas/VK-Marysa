import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {useInView} from 'react-intersection-observer';

type UserProfile = {
  name: string;
  email: string;
}

type GenreFilm = {
  src: string;
  name: string;
  id: number;
}


export const GenreComponent: React.FC = () => {

  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [genreFilm, setGenreFilm] = useState<GenreFilm[]>([]);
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
      { id: 1, name: "Драма" },
      { id: 2, name: "Комедия" },
      { id: 3, name: "Детектив" },
      { id: 4, name: "Семейное" },
      { id: 5, name: "Историческое" },
      { id: 6, name: "Триллер" },
      { id: 7, name: "Фантастика" },
      { id: 8, name: "Приключение" },
    ];
    for(let i = 1; i <= 8; i++){
      const filmName = ArrNameFilm.find((filmname) => filmname.id === i)
      if(filmName){
        updateArr.push({src: `/src/IMG/genre${i}.png`, name: filmName.name, id: filmName.id})
      }
    }
    setGenreFilm(updateArr);
  }, []);

  useEffect(() => {
    if(inView){
      const timer = setTimeout(() => {
        setState(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [inView]);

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
          <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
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
                transition: 'opacity 0.3s ease'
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
            value={onInput} 
            onChange={funcTargetInput}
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
      <div style={{ width: '100%', margin: '0 auto', padding: '40px 60px', boxSizing: 'border-box', overflow: 'visible' }}>
        <div style={{ marginBottom: "40px", textAlign: "left" }}>
          <h1 style={{ 
            marginBottom: "40px",
            background: "linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            margin: "0 0 40px 0"
          }}>
            Жанры фильмов
          </h1>
        </div>
      
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "28px",
            listStyle: "none",
            padding: "0",
            marginBottom: "40px",
            width: "100%",
            maxWidth: "1700px",
            margin: "0 auto 40px auto"
          }}
        >
  {filterGenre.map((genre, id) => (
    <li
      key={id}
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
      }}
    >
      <img
      onClick={() => {
        navigate("/definiteMovie");
        localStorage.setItem("NameGenre", genre.name);
      }}
        src={genre.src}
        alt={genre.name}
        style={{
          width: "100%",
          height: "450px",
          objectFit: "cover",
          display: "block",
          borderRadius: "12px"
        }}
      />
    </li>
  ))}
</ul>
        {state && <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "28px",
            listStyle: "none",
            padding: "0",
            marginBottom: "40px",
            width: "100%",
            maxWidth: "1700px",
            margin: "0 auto 40px auto"
          }}
        >
  <div
        ref={ref}
      >
      </div>
</ul>}

        <div ref={ref} style={{ height: "200px", marginTop: "40px" }}></div>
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
        
        {/* YouTube Icon */}
        <a 
          href="https://youtube.com" 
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
          YT
        </a>
        
        {/* OK Icon */}
        <a 
          href="https://ok.ru" 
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
          OK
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
  );
};

export default GenreComponent;
