import { useEffect, useRef, useState } from 'react';
import "./InisTest.css";
import { Modal } from './Modal';
import { Register } from './Register';
import { ModalFilm } from './ModalFilm';
import { ModalFilmFiltr } from './ModalFilmFiltr';
import {Login} from './Login';
import { Link } from 'react-router-dom';
import FilmRating from './FilmRating';
import UserRatingsStats from './UserRatingsStats';
import { useNavigate } from 'react-router-dom';

type listFilmImg = {
  id: number;
  src: string;
  name: string;
  rating: number;
}

type UserProfile = {
    name: string;
    email: string;
}
  
export const Profile = () => {
  const [count, setCount] = useState<listFilmImg[]>([]);
  const [open, setOpen] = useState(false);
  const [modalFilm, setModalFilm] = useState(false);
  const [modalFilmFilter, setModalFilmFilter] = useState(false);
  const [showRatingsStats, setShowRatingsStats] = useState(false);
  const [onInput, setOnInput] = useState("");
  const [authreg, setAuthReg] = useState(false);
  const [replacement, setReplacement] = useState(0);
  const [repCount, setRepCount] = useState(0);
  const [textContent, setTextContent] = useState<string>("");
  const [showProfileModal, setShowProfileModal] = useState(false);

  const navigate = useNavigate();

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
      {id: 8, name: "инспектор Гаврилов", rating: 5},
      {id: 9, name: "Шифр", rating: 4},
      {id: 10, name: "Командир", rating: 5},
    ] 
    for(let i = 1; i<=10  ; i++){
      const filmName = ArrNameFilm.find((filmname) => filmname.id === i);
      if(filmName){
        newImg.push({id: filmName.id, src:   `/src/IMG/${i}.png `, name: filmName.name, rating: filmName.rating});
      }
    };
    setCount(newImg);
  }, [repCount]);

  useEffect(() => {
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
      { id: 11, name: "Шерлок Холмс и доктор Ватсон: Знакомство"},
    ];
  
    const FlM = ArrNameFilm.find((filmname) => filmname.id === replacement);
    if (FlM) {
      setTextContent(FlM.name);
    }
  }, [replacement]);

   
  const openModal = () => {
    if (userData) {
      // Если пользователь авторизован, показываем информацию аккаунта
      setShowProfileModal(true);
    } else {
      // Если не авторизован, показываем модальное окно входа
      setOpen(true);
    }
    setModalFilmFilter(false);
  };

  const closeModal = () => {
    setOpen(false);
  };

  const closeProfileModal = () => {
    setShowProfileModal(false);
  };

  const openModalFilm = () => {
    setModalFilm(true);
  };

  const closeModalFilm = () => {
    setModalFilm(false);
  };


  const closeModalFilmFilter = () => {
    setModalFilmFilter(false);
    setOnInput("");
  };

  const openRatingsStats = () => {
    setShowRatingsStats(true);
  };

  const closeRatingsStats = () => {
    setShowRatingsStats(false);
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


  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No token found, please login.');
          return;
        }

        const response = await fetch('http://localhost:5000/profile', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }

        const data: UserProfile = await response.json();
        setUserData(data); // Сохраняем имя и email пользователя
      } catch (err) {
        console.error('Failed to fetch profile:', err)
        setError('Failed to fetch profile');
      }
    };

    fetchProfile();
  }, []);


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

        {/* Navigation Buttons */}
        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: 'wrap'
        }}>
          <button style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(74, 144, 226, 0.3)"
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
            <Link to="/profile/genre" style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 600
            }}>
              Жанры
            </Link>
          </button>
          <button style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(74, 144, 226, 0.3)"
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
            <Link to="/profile" style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 600
            }}>
              Главная
            </Link>
          </button>
          <button 
            onClick={openRatingsStats}
            style={{
              padding: "12px 24px",
              background: "linear-gradient(135deg, #4caf50 0%, #43a047 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(76, 175, 80, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(76, 175, 80, 0.3)';
            }}
          >
            Мои рейтинги
          </button>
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
              transition: 'all 0.3s ease'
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
            {userData ? 'Аккаунт' : 'Войти'}
          </button>
        </div>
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

      {/* Модальное окно с информацией аккаунта */}
      <Modal isOpen={showProfileModal} onClose={closeProfileModal}>
        <div style={{
          padding: '24px',
          color: '#fff'
        }}>
          <h2 style={{
            marginBottom: '24px',
            fontSize: '24px',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Информация аккаунта
          </h2>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <p style={{
                margin: '0 0 8px 0',
                fontSize: '14px',
                color: '#64b5f6',
                fontWeight: 600
              }}>
                Имя:
              </p>
              <p style={{
                margin: 0,
                fontSize: '18px',
                color: '#fff',
                fontWeight: 500
              }}>
                {userData?.name}
              </p>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <p style={{
                margin: '0 0 8px 0',
                fontSize: '14px',
                color: '#64b5f6',
                fontWeight: 600
              }}>
                Email:
              </p>
              <p style={{
                margin: 0,
                fontSize: '18px',
                color: '#fff',
                fontWeight: 500
              }}>
                {userData?.email}
              </p>
            </div>
          </div>
          <div style={{
            marginTop: '24px',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <button
              onClick={async () => {
                await localStorage.removeItem("token");
                navigate("/");
              }}
              style={{
                padding: '12px 28px',
                background: 'linear-gradient(135deg, #f44336 0%, #e53935 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(244, 67, 54, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(244, 67, 54, 0.3)';
              }}
            >
              Выйти
            </button>
          </div>
        </div>
      </Modal>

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

      {/* Modal for Film Filter */}
      <div>
        <ModalFilmFiltr isOpenFilm={modalFilmFilter} onClose={closeModalFilmFilter}>
          {filterFilm.map((film) => (
            <li key={film.id}>
              <a href='#section'>
                <img src={film.src} alt={`Film${film.name}`} className='size-film-filter' style={{width: '50px', height: '70px'}}></img>
                <button key={film.id} onClick={() => (film.id == 1? ScrollFilm1(): null, film.id == 4? ScrollFilm2(): null, film.id == 7? ScrollFilm3(): null, film.id == 2? ScrollFilm4(): null)}>{film.id}</button>
              </a>
            </li>
          ))}
        </ModalFilmFiltr>
      </div>

      {/* Films Grid */}
      <div style={{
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
            onClick={() => {}}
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

      {/* Модальное окно для статистики рейтингов */}
      <Modal isOpen={showRatingsStats} onClose={closeRatingsStats}>
        <UserRatingsStats onClose={closeRatingsStats} />
      </Modal>
    </div>
  );
}; 

export default Profile;


