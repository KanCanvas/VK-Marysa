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

  const sectionRef = useRef<(HTMLLIElement | null)[]>([]);
  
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
            placeholder='Название фильма или рейтинг'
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

        {/* Login Button */}
        <button 
          onClick={openModal} 
          style={{
            padding: '12px 24px', 
            background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '12px', 
            cursor: 'pointer', 
            fontSize: '15px', 
            fontWeight: 600, 
            boxShadow: '0 4px 15px rgba(74, 144, 226, 0.4)', 
            transition: 'all 0.3s ease',
            flexShrink: 0
          }} 
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(74, 144, 226, 0.5)';
            e.currentTarget.style.background = 'linear-gradient(135deg, #5ba0f2 0%, #4087cd 100%)';
          }} 
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(74, 144, 226, 0.4)';
            e.currentTarget.style.background = 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)';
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
        maxWidth: '1400px',
        margin: '0 auto 60px',
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          padding: 'clamp(24px, 4vw, 40px)'
        }}>
          {/* Left side - Film Info */}
          <div style={{ zIndex: 2 }}>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 700,
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: '1.2'
            }}>
              {textContent}
            </h1>
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center',
              marginTop: '30px'
            }}>
              <button 
                onClick={openModalFilm} 
                style={{
                  padding: '14px 32px',
                  background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(74, 144, 226, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(74, 144, 226, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(74, 144, 226, 0.3)';
                }}
              >
                Смотреть трейлер
              </button>
              <button
                onClick={Repa}
                style={{
                  padding: '14px 24px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              >
                <img 
                  src='./src/IMG/button.png' 
                  alt='Refresh'
                  style={{
                    width: '24px',
                    height: '24px',
                    filter: 'brightness(0) invert(1)'
                  }}
                />
                Другое
              </button>
            </div>
          </div>

          {/* Right side - Film Image */}
          <div style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onClick={openModal}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
          >
            <img 
              src={`/src/IMG/${replacement}.png`}
              alt={textContent}
              style={{
                width: '100%',
                height: 'clamp(300px, 40vw, 500px)',
                objectFit: 'cover',
                display: 'block',
                border: '2px solid rgba(100, 181, 246, 0.2)',
                borderRadius: '16px',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
        </div>
        <ModalFilm isOpenFilm={modalFilm} onClose={closeModalFilm}>
          <div>
            <video width="100%" controls>
              <source src='/src/Film/Шерлок Холмс.mp4' type='video/mp4'></source>
            </video>
          </div>
        </ModalFilm>
      </div>

      {/* Films Grid */}
      <div
        style={{
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '24px',
          padding: '0 20px',
          marginBottom: '40px'
        }}
        className="films-grid"
      >
        {filterFilm.map((film, id) => (
          <li
            key={id}
            ref={(el) => (sectionRef.current[film.id] = el)}
            id={`section-${film.id}`}
            style={{
              listStyle: 'none',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              width: '100%',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(100, 181, 246, 0.4)';
              e.currentTarget.style.borderColor = 'rgba(100, 181, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            <img
              src={film.src}
              alt={`Film ${film.name}`}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div style={{ 
              padding: '16px', 
              color: '#fff',
              background: 'rgba(0, 0, 0, 0.2)'
            }}>
              <h3 style={{ 
                fontSize: '18px', 
                margin: '0 0 12px 0',
                fontWeight: 600
              }}>
                {film.name}
              </h3>
              <div style={{ marginTop: '12px' }}>
                <FilmRating 
                  filmId={film.id}
                  filmName={film.name}
                  initialRating={film.rating}
                  size={18}
                  showAverage={true}
                />
              </div>
            </div>
          </li>
        ))}
      </div>
    </div>
  );
}; 

export default InisTest;