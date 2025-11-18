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
        localStorage.setItem("userDataName", data?.name);
        localStorage.setItem("userDataEmail", data?.email);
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
        gap: '40px',
        flexWrap: 'wrap'
      }}>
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
          
          <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <Link 
              to="/profile"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: 500,
                borderBottom: '2px solid #fff',
                paddingBottom: '4px'
              }}
            >
              Главная
            </Link>
            <Link 
              to="/profile/genre"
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
            </Link>
          </nav>
        </div>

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

        {userData ? (
          <div
            onClick={() => {
              navigate("/account")
            }
            }
          >
            {userData.name}
          </div>
        ) : (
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
        )}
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
                await localStorage.removeItem("userDataName");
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


