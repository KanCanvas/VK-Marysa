import { useEffect, useRef, useState } from 'react';
import "./InisTest.css";
import { Modal } from './Modal';
import { Register } from './Register';
import { ModalFilm } from './ModalFilm';
import { ModalFilmFiltr } from './ModalFilmFiltr';
import {Login} from './Login';
import FilmRating from './FilmRating';

type listFilmImg = {
  id: number;
  src: string;
  name: string;
  rating: number;
}

export const InisTest = () => {

  localStorage.removeItem("userDataName");

  const [count, setCount] = useState<listFilmImg[]>([]);
  const [open, setOpen] = useState(false);
  const [modalFilm, setModalFilm] = useState(false);
  const [modalFilmFilter, setModalFilmFilter] = useState(false);

  const [onInput, setOnInput] = useState("");
  const [authreg, setAuthReg] = useState(false);
  const [replacement, setReplacement] = useState(0);
  const [repCount, setRepCount] = useState(0);
  const [textContent, setTextContent] = useState<string>("");
  const [arr2, setArr2] = useState<listFilmImg[]>([]);

  const sectionRef = useRef<(HTMLDivElement | null)[]>([]);
  
  useEffect(() => {
    const newImg: listFilmImg[] = []; 
    const ArrNameFilm = [
      {id: 1, name: "Беспринципные", rating: 5},
      {id: 2, name: "Воздух", rating: 4},
      {id: 3, name: "Лед 3", rating: 4},
      {id: 4, name: "Внутри убийцы", rating: 5},
      {id: 5, name: "Папины дочки", rating: 4},
      {id: 6, name: "Холоп", rating: 5},
      {id: 7, name: "Три богатыря", rating: 4},
      {id: 8, name: "Инспектор Гаврилов", rating: 5},
      {id: 9, name: "Шифр", rating: 4},
      {id: 10, name: "Командир", rating: 5},
    ] 
    for(let i = 1; i<=10  ; i++){
      const filmName = ArrNameFilm.find((filmname) => filmname.id === i);
      if(filmName){
        newImg.push({id: filmName.id, src:   `/src/IMG/${i}.png `, name: filmName.name, rating: filmName.rating});
      }
    };
    if (newImg.some((film) => film.id === replacement)) {
      newImg.forEach((film) => (film.id === replacement? (film.name = "Шерлок Холмс и доктор Ватсон: Знакомство", film.src = `/src/IMG/${11}.png`, film.id = 11, film.rating = 5): film.name, film.id, film.src, film.rating));
    }
    setCount(newImg);
  }, [repCount, replacement, arr2]);

  useEffect(() => {
    const newImg: listFilmImg[] = [];
    const ArrNameFilm = [
      { id: 1, name: "Беспринципные", rating: 5 },
      { id: 2, name: "Воздух", rating: 4 },
      { id: 3, name: "Лед 3", rating: 4 },
      { id: 4, name: "Внутри убийцы", rating: 5 },
      { id: 5, name: "Папины дочки", rating: 4 },
      { id: 6, name: "Холоп", rating: 5 },
      { id: 7, name: "Три богатыря", rating: 4 },
      { id: 8, name: "Инспектор Гаврилов", rating: 5 },
      { id: 9, name: "Шифр", rating: 4 },
      { id: 10, name: "Командир", rating: 5 },
      { id: 11, name: "Шерлок Холмс и доктор Ватсон: Знакомство", rating: 5},
    ];
  
    const FlM = ArrNameFilm.find((filmname) => filmname.id === replacement);
    if (FlM) {
      setTextContent(FlM.name);
    }
    for(let i = 1; i<=11  ; i++){
      const filmName = ArrNameFilm.find((filmname) => filmname.id === i);
      if(filmName){
        newImg.push({id: filmName.id, src:   `/src/IMG/${i}.png `, name: filmName.name, rating: filmName.rating});
      }  
    };
    
    setArr2(newImg);
  }, [replacement]);

   
  const openModal = () => {
    setOpen(true);
    setModalFilmFilter(false);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const openModalFilm = () => {
    setModalFilm(true);
  };

  const closeModalFilm = () => {
    setModalFilm(false);
  };


  const closeModalFilmFilter = () => {
    setModalFilmFilter(false);
  };
  useEffect(() => {
    console.log(onInput);
    if (onInput === "") { 
      setModalFilmFilter(false); 
    } else {
      setModalFilmFilter(true); 
    }
  }, [onInput]);

  const funcTargetInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setOnInput(value);
    console.log(onInput);
  };
  

  const scrollToSection  = <T extends number | string> (id: T): void =>  {
    const section = sectionRef.current.find((el) => el && el.id === `section-${id}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }; 

  const filterFilm = count.filter((film) => film.name.toLowerCase().includes(onInput.toLowerCase()) || film.rating.toString().includes(onInput));
  
  const ScrollFilm = <T extends number>(id: T, message: string) => {
    if(filterFilm.find((idFilm) => idFilm.id === id)){
      scrollToSection(id);
      console.log(message);
    }
  };

  const ScrollFilm1 = () => ScrollFilm(1, "F");
  const ScrollFilm2 = () => ScrollFilm(4, "G");
  const ScrollFilm3 = () => ScrollFilm(7, "H");
  const ScrollFilm4 = () => ScrollFilm(2, "Two");
  const ScrollFilm5 = () => ScrollFilm(5, "Five");
  

  const AuthReg = () => {
    setAuthReg(true);
  };
  const AuthRegis = () => {
    setAuthReg(false);
  };
 
  useEffect(() => {
    const Replacement = (min: number, max: number): number => {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    const RepRan = Replacement(1, 11);
    setReplacement(RepRan);
  }, [repCount]);

  const Repa = () => {
    setRepCount(repCount + 1);
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0e1c2a',
      backgroundAttachment: 'fixed',
      padding: 0,
      boxSizing: 'border-box',
      color: '#fff'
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
        gap: '40px'
      }}>
        {/* Logo */}
        <img 
          src='/src/IMG/маруся white.png'  
          alt='Логотип' 
          style={{ 
            width: '120px',  
            height: 'auto', 
            cursor: 'pointer',
            flexShrink: 0
          }}
        />

        {/* Navigation Links */}
        <nav style={{ display: 'flex', gap: '32px', alignItems: 'center', flex: '1' }}>
          <a 
            href='#' 
            style={{
              color: '#fff',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: 600,
              borderBottom: '2px solid #fff',
              paddingBottom: '4px'
            }}
          >
            Главная
          </a>
          <a 
            href='/profile/genre'
            style={{
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: 500,
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
          >
            Жанры
          </a>
        </nav>

        {/* Search */}
        <div style={{ 
          flex: '1', 
          maxWidth: '400px', 
          position: 'relative',
          display: 'flex',
          alignItems: 'center'
        }}>
          <input
            placeholder='Поиск'
            value={onInput}
            onChange={funcTargetInput}
            style={{
              width: '100%', 
              padding: '10px 16px 10px 40px', 
              fontSize: '15px', 
              border: '1px solid rgba(255, 255, 255, 0.2)', 
              borderRadius: '8px', 
              outline: 'none',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          />
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.7)" 
            strokeWidth="2"
            style={{
              position: 'absolute',
              left: '12px',
              pointerEvents: 'none'
            }}
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>

        {/* Login Button */}
        <button 
          onClick={openModal} 
          style={{
            padding: '10px 24px', 
            background: 'transparent', 
            color: '#fff', 
            border: '1px solid rgba(255, 255, 255, 0.3)', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            fontSize: '15px', 
            fontWeight: 500, 
            transition: 'all 0.3s ease',
            flexShrink: 0
          }} 
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
          }} 
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
          }}
        >
          Войти
        </button>
      </header>

      <Modal isOpen={open} onClose={closeModal}>
         {authreg === true? <Register></Register>: <Login></Login>}
         {authreg === true? 
           <button className='auth-toggle-button' onClick={AuthRegis}>
             У меня уже есть аккаунт
           </button>: 
           <button className='auth-toggle-button' onClick={AuthReg}>
             Создать новый аккаунт
           </button>
         }
      </Modal>

      {/* Modal for Film Filter */}
      <div>
        <ModalFilmFiltr isOpenFilm={modalFilmFilter} onClose={() => closeModalFilmFilter()}>
          <ul className='film-filter-list'>
            {filterFilm.map((film) => (
              <li key={film.id} className='film-filter-item'>
                <a href='#section' className='film-filter-link'>
                  <img 
                    src={film.src} 
                    alt={`Film ${film.name}`} 
                    className='film-filter-image'
                  />
                  <div className='film-filter-info'>
                    <h3 className='film-filter-title'>{film.name}</h3>
                    <div style={{ marginTop: '4px' }}>
                      <FilmRating 
                        filmId={film.id}
                        initialRating={film.rating}
                        size={14}
                        readonly={true}
                      />
                    </div>
                  </div>
                  <button 
                    className='film-filter-button'
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (film.id === 1) ScrollFilm1();
                      else if (film.id === 4) ScrollFilm2();
                      else if (film.id === 7) ScrollFilm3();
                      else if (film.id === 2) ScrollFilm4();
                      else if (film.id === 5) ScrollFilm5();
                    }}
                  >
                    {film.id}
                  </button>
                </a>
              </li>
            ))}
          </ul>
        </ModalFilmFiltr>
      </div>

      {/* Hero Section - Featured Film */}
      <div style={{
        width: '100%',
        maxWidth: '1920px',
        margin: '0 auto',
        padding: '60px 40px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        {/* Left side - Film Info */}
        <div>
          {/* Rating, Year, Genre, Duration */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '20px',
            flexWrap: 'wrap'
          }}>
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '18px',
              fontWeight: 600,
              color: '#ffd700'
            }}>
              ★7,5
            </span>
            <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>1979</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>детектив</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>1 ч 47 мин</span>
          </div>

          {/* Film Title */}
          <h1 style={{
            fontSize: '56px',
            fontWeight: 700,
            marginBottom: '20px',
            color: '#fff',
            lineHeight: '1.2'
          }}>
            {textContent}
          </h1>

          {/* Description */}
          <p style={{
            fontSize: '18px',
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            marginBottom: '32px',
            maxWidth: '600px'
          }}>
            Увлекательные приключения самого известного сыщика всех времен
          </p>

          {/* Buttons */}
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={openModalFilm} 
              style={{
                padding: '12px 32px',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 600,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#1d4ed8';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#2563eb';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Трейлер
            </button>
            <button
              style={{
                padding: '12px 32px',
                background: 'transparent',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 500,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
            >
              О фильме
            </button>
            <button
              onClick={() => openModal()}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '40%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <img src='../src/Vector/VectorFavorites.png' alt='VectorFavorites' width="24" height="24"></img>
            </button>
            <button
            onClick={() => Repa()}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '40%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <img src='../src/Vector/VectorUpdate.png' alt='VectorUpdate' width="24" height="24"></img>
            </button>
          </div>
        </div>

        {/* Right side - Film Image */}
        <div style={{
          position: 'relative',
          borderRadius: '12px',
          overflow: 'hidden',
          width: '680px',
          height: '552px',
          flexShrink: 0
        }}>
          <img 
            src={`/src/IMG/${replacement}.png`}
            alt={textContent}
            style={{
              width: '680px',
              height: '552px',
              objectFit: 'cover',
              display: 'block',
              borderRadius: '12px'
            }}
          />
        </div>
        <ModalFilm isOpenFilm={modalFilm} onClose={closeModalFilm}>
          <div>
            <video width="100%" controls>
              <source src='/src/Film/Шерлок Холмс.mp4' type='video/mp4'></source>
            </video>
          </div>
        </ModalFilm>
      </div>

      {/* Top 10 Films Section */}
      <div style={{
        width: '100%',
        maxWidth: '1920px',
        margin: '0 auto',
        padding: '0 40px 80px'
      }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: 700,
          marginBottom: '32px',
          color: '#fff'
        }}>
          Топ 10 фильмов
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '280px 280px 280px 280px 280px',
            gridTemplateRows: '420px 420px',
            gap: '24px',
            justifyContent: 'center',
            maxWidth: '100%',
            gridAutoFlow: 'row'
          }}
        >
          {(() => {
            // Создаем список всех фильмов от 1 до 10
            const top10Films: listFilmImg[] = [];
            const ArrNameFilm = [
              {id: 1, name: "Беспринципные", rating: 5},
              {id: 2, name: "Воздух", rating: 4},
              {id: 3, name: "Лед 3", rating: 4},
              {id: 4, name: "Внутри убийцы", rating: 5},
              {id: 5, name: "Папины дочки", rating: 4},
              {id: 6, name: "Холоп", rating: 5},
              {id: 7, name: "Три богатыря", rating: 4},
              {id: 8, name: "Инспектор Гаврилов", rating: 5},
              {id: 9, name: "Шифр", rating: 4},
              {id: 10, name: "Командир", rating: 5},
            ];
            
            // Добавляем все фильмы от 1 до 10, исключая тот, который на главном постере
            for(let i = 1; i <= 10; i++) {
              if (i !== replacement) { // Исключаем фильм на главном постере
                const filmName = ArrNameFilm.find((filmname) => filmname.id === i);
                if(filmName) {
                  top10Films.push({
                    id: filmName.id, 
                    src: `/src/IMG/${i}.png `, 
                    name: filmName.name, 
                    rating: filmName.rating
                  });
                }
              }
            }
            
            // Если осталось 9 фильмов (когда replacement от 1 до 10), добавляем еще один
            // Берем первый фильм из списка и добавляем его еще раз, чтобы было 10 фильмов
            if (top10Films.length === 9 && replacement >= 1 && replacement <= 10) {
              if (top10Films.length > 0) {
                // Берем первый фильм из списка и добавляем его с уникальным id (id + 100, чтобы не конфликтовать)
                const firstFilm = top10Films[0];
                top10Films.push({
                  ...firstFilm,
                  id: firstFilm.id + 100 // Уникальный id для дубликата
                });
              }
            }
            
            // Фильтруем по поисковому запросу, если есть
            const filtered = top10Films.filter((film) => 
              film.name.toLowerCase().includes(onInput.toLowerCase()) || 
              film.rating.toString().includes(onInput)
            );
            
            return filtered.slice(0, 10);
          })().map((film, id) => (
            <div
              key={id}
              ref={(el) => (sectionRef.current[film.id] = el)}
              id={`section-${film.id}`}
              style={{
                position: 'relative',
                background: 'transparent',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '280px',
                height: '420px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              {/* Number Badge */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(0, 0, 0, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                fontSize: '18px',
                fontWeight: 700,
                color: '#fff',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                {id + 1}
              </div>
              <img
                src={film.src}
                alt={`Film ${film.name}`}
                style={{
                  width: '280px',
                  height: '420px',
                  objectFit: 'cover',
                  display: 'block',
                  borderRadius: '12px'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Social Media Icons */}
      <div style={{
        position: 'fixed',
        bottom: '40px',
        right: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 100
      }}>
        <a 
          href="#" 
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            textDecoration: 'none'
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
          <span style={{ color: '#fff', fontSize: '18px', fontWeight: 600 }}>VK</span>
        </a>
        <a 
          href="#" 
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            textDecoration: 'none'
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        </a>
        <a 
          href="#" 
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            textDecoration: 'none'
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
          <span style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>OK</span>
        </a>
        <a 
          href="#" 
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            textDecoration: 'none'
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.297 0-.539.242-.539.539v2.882c0 .297.242.539.539.539h1.486c.297 0 .539-.242.539-.539V8.7c0-.297-.242-.539-.539-.539h-1.486zm-3.91 0c-.297 0-.539.242-.539.539v5.764c0 .297.242.539.539.539h1.485c.297 0 .539-.242.539-.539V8.7c0-.297-.241-.539-.539-.539h-1.486zm-3.91 0c-.297 0-.539.242-.539.539v5.764c0 .297.242.539.539.539h1.486c.297 0 .539-.242.539-.539V8.7c0-.297-.242-.539-.539-.539H9.742zm-3.91 0c-.297 0-.539.242-.539.539v5.764c0 .297.242.539.539.539h1.486c.297 0 .539-.242.539-.539V8.7c0-.297-.242-.539-.539-.539H5.832z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}; 

export default InisTest;