import React, { useState, useEffect } from 'react';

type UserRating = {
  filmId: number;
  filmName: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
};

type UserRatingsStatsProps = {
  onClose?: () => void;
};

export const UserRatingsStats: React.FC<UserRatingsStatsProps> = ({ onClose }) => {
  const [ratings, setRatings] = useState<UserRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserRatings = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Необходимо войти в систему');
          return;
        }

        const response = await fetch('http://localhost:5000/film-ratings', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setRatings(data.ratings);
        } else {
          setError('Ошибка загрузки рейтингов');
        }
      } catch (err) {
        console.error('Error fetching user ratings:', err);
        setError('Ошибка загрузки рейтингов');
      } finally {
        setLoading(false);
      }
    };

    fetchUserRatings();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Загрузка ваших рейтингов...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p style={{ color: 'red' }}>{error}</p>
        {onClose && (
          <button onClick={onClose} style={{ marginTop: '10px' }}>
            Закрыть
          </button>
        )}
      </div>
    );
  }

  const averageRating = ratings.length > 0 
    ? ratings.reduce((sum, rating) => sum + rating.rating, 0) / ratings.length 
    : 0;

  return (
    <div style={{ 
      padding: '30px', 
      maxWidth: '700px', 
      margin: '0 auto',
      color: '#fff'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        paddingBottom: '20px'
      }}>
        <h2 style={{
          margin: 0,
          background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: '28px',
          fontWeight: 700
        }}>
          Ваши рейтинги фильмов
        </h2>
        {onClose && (
          <button 
            onClick={onClose}
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #f44336 0%, #e53935 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)'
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
            Закрыть
          </button>
        )}
      </div>

      {ratings.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '16px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.7)', 
            fontSize: '18px',
            margin: 0
          }}>
            Вы еще не оценили ни одного фильма
          </p>
        </div>
      ) : (
        <>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(100, 181, 246, 0.1) 0%, rgba(144, 202, 249, 0.1) 100%)', 
            padding: '24px', 
            borderRadius: '16px', 
            marginBottom: '30px',
            textAlign: 'center',
            border: '1px solid rgba(100, 181, 246, 0.2)',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ 
              margin: '0 0 20px 0',
              fontSize: '22px',
              fontWeight: 600,
              color: '#64b5f6'
            }}>
              Статистика
            </h3>
            <div style={{ 
              display: 'flex',
              justifyContent: 'center',
              gap: '40px',
              flexWrap: 'wrap'
            }}>
              <div>
                <p style={{ 
                  margin: '0 0 8px 0',
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 500
                }}>
                  Всего оценок
                </p>
                <p style={{ 
                  margin: 0,
                  fontSize: '32px',
                  fontWeight: 700,
                  color: '#64b5f6'
                }}>
                  {ratings.length}
                </p>
              </div>
              <div>
                <p style={{ 
                  margin: '0 0 8px 0',
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 500
                }}>
                  Средняя оценка
                </p>
                <p style={{ 
                  margin: 0,
                  fontSize: '32px',
                  fontWeight: 700,
                  color: '#ffd700'
                }}>
                  {averageRating.toFixed(1)}/5
                </p>
              </div>
            </div>
          </div>

          <div style={{ 
            maxHeight: '500px', 
            overflowY: 'auto',
            paddingRight: '8px'
          }}>
            {ratings.map((rating) => (
              <div 
                key={`${rating.filmId}-${rating.updatedAt}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  marginBottom: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(100, 181, 246, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(100, 181, 246, 0.3)';
                  e.currentTarget.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div>
                  <h4 style={{ 
                    margin: '0 0 8px 0', 
                    fontSize: '18px',
                    fontWeight: 600,
                    color: '#fff'
                  }}>
                    {rating.filmName}
                  </h4>
                  <p style={{ 
                    margin: 0, 
                    fontSize: '13px', 
                    color: 'rgba(255, 255, 255, 0.6)'
                  }}>
                    Обновлено: {new Date(rating.updatedAt).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  fontSize: '20px',
                  fontWeight: 'bold'
                }}>
                  <span style={{ color: '#ffd700' }}>
                    {'★'.repeat(rating.rating)}{'☆'.repeat(5 - rating.rating)}
                  </span>
                  <span style={{ 
                    color: '#fff', 
                    fontSize: '18px',
                    fontWeight: 700
                  }}>
                    {rating.rating}/5
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default UserRatingsStats;
