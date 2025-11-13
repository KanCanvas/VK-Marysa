import React, { useState, useEffect } from 'react';
import { Rating } from "react-simple-star-rating";

type FilmRatingProps = {
  filmId: number;
  filmName?: string;
  initialRating?: number;
  onRatingChange?: (filmId: number, rating: number) => void;
  size?: number;
  readonly?: boolean;
  showAverage?: boolean;
};

export const FilmRating: React.FC<FilmRatingProps> = ({
  filmId,
  filmName = '',
  initialRating = 0,
  onRatingChange,
  size = 20,
  readonly = false,
  showAverage = false
}) => {
  const [rating, setRating] = useState(initialRating);
  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [loading, setLoading] = useState(false);

  // Загружаем рейтинг пользователя с сервера
  useEffect(() => {
    const fetchUserRating = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await fetch(`http://localhost:5000/film-rating/${filmId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setRating(data.rating);
        }
      } catch (error) {
        console.error('Error fetching user rating:', error);
      }
    };

    fetchUserRating();
  }, [filmId]);

  // Загружаем средний рейтинг фильма
  useEffect(() => {
    if (showAverage) {
      const fetchAverageRating = async () => {
        try {
          const response = await fetch(`http://localhost:5000/film-rating-average/${filmId}`);
          if (response.ok) {
            const data = await response.json();
            setAverageRating(data.averageRating);
            setTotalRatings(data.totalRatings);
          }
        } catch (error) {
          console.error('Error fetching average rating:', error);
        }
      };

      fetchAverageRating();
    }
  }, [filmId, showAverage]);

  const handleRatingChange = async (newRating: number) => {
    if (readonly) return;
    
    setLoading(true);
    setRating(newRating);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found');
        return;
      }

      const response = await fetch('http://localhost:5000/film-rating', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          filmId,
          rating: newRating,
          filmName
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Rating saved successfully:', data);
        alert("norma")
        
        
        // Обновляем средний рейтинг если показываем его
        if (showAverage) {
          const avgResponse = await fetch(`http://localhost:5000/film-rating-average/${filmId}`);
          if (avgResponse.ok) {
            const avgData = await avgResponse.json();
            setAverageRating(avgData.averageRating);
            setTotalRatings(avgData.totalRatings);
          }
        }
      } else {
        const err = await response.json().catch(()=>({}));
        console.error('Server error: ', err);
        alert("Ошибка сохранения рейтинга: " + (err.error || 'Неизвестная ошибка'));
        return;
      }
    } catch (error) {
      console.error('Error saving rating:', error);
    } finally {
      setLoading(false);
    }

    // Вызываем callback если он передан
    if (onRatingChange) {
      onRatingChange(filmId, newRating);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <Rating
          onClick={handleRatingChange}
          initialValue={rating}
          size={size}
          fillColor="#ffd700"
          emptyColor="rgba(255, 255, 255, 0.3)"
          readonly={readonly || loading}
          allowHalfIcon={false}
          allowHover={!readonly && !loading}
        />
        <span style={{ 
          fontSize: '15px', 
          color: rating > 0 ? '#ffd700' : 'rgba(255, 255, 255, 0.6)',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          {rating > 0 ? (
            <>
              <span>{rating.toFixed(1)}</span>
              <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)' }}>/5</span>
            </>
          ) : 'Нет оценки'}
        </span>
        {loading && (
          <span style={{ 
            fontSize: '13px', 
            color: 'rgba(255, 255, 255, 0.6)',
            fontStyle: 'italic'
          }}>
            Сохранение...
          </span>
        )}
      </div>
      
      {showAverage && averageRating > 0 && (
        <div style={{ 
          fontSize: '13px', 
          color: 'rgba(255, 255, 255, 0.7)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span>Средняя:</span>
          <span style={{ 
            color: '#ffd700',
            fontWeight: 600
          }}>
            {averageRating.toFixed(1)}
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            ({totalRatings} {totalRatings === 1 ? 'оценка' : totalRatings < 5 ? 'оценки' : 'оценок'})
          </span>
        </div>
      )}
    </div>
  );
};

export default FilmRating;
