import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating?: number;
  size?: number;
  color?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating = 5,
  size = 16,
  color = '#9C4535',
}) => {
  const fullStars = Math.round(rating);

  return (
    <div
      style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          size={size}
          strokeWidth={1.6}
          fill={idx < fullStars ? color : 'none'}
          color={color}
          aria-hidden="true"
        />
      ))}
    </div>
  );
};
