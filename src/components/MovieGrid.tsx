import React from 'react';
import MovieCard from './MovieCard';
import { Movie, TVShow } from '../types';

interface MovieGridProps {
  title: string;
  items: (Movie | TVShow)[];
  type?: 'movie' | 'tv';
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const MovieGrid: React.FC<MovieGridProps> = ({ 
  title, 
  items, 
  type, 
  loading = false, 
  size = 'medium' 
}) => {
  const gridCols = {
    small: 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10',
    medium: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
    large: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
  };

  if (loading) {
    return (
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className={`grid ${gridCols[size]} gap-6`}>
          {Array.from({ length: size === 'large' ? 5 : 10 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-700 aspect-[2/3] rounded-xl mb-4"></div>
              <div className="h-4 bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-700 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className="text-gray-400 text-center py-8">
          No items found
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
      <div className={`grid ${gridCols[size]} gap-6`}>
        {items.map((item) => (
          <MovieCard 
            key={item.id} 
            item={item} 
            type={type}
            size={size}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;