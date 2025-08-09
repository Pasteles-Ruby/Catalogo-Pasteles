import React, { useState } from 'react';

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  size?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setRating, size = 'text-xl' }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className={`flex items-center space-x-1 ${size} text-yellow-400`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!setRating}
          className={`transition-transform duration-150 ${setRating ? 'cursor-pointer transform hover:scale-125' : 'cursor-default'}`}
          onClick={() => setRating?.(star)}
          onMouseEnter={() => setRating && setHoverRating(star)}
          onMouseLeave={() => setRating && setHoverRating(0)}
          aria-label={`Calificar con ${star} estrellas`}
        >
          <i
            className={
              (hoverRating || rating) >= star
                ? 'fas fa-star'
                : 'far fa-star'
            }
          ></i>
        </button>
      ))}
    </div>
  );
};

export default StarRating;