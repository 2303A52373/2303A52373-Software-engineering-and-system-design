import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { Movie, TVShow } from '../types';

interface ScrollableListProps {
  title: string;
  items: (Movie | TVShow)[];
  type?: 'movie' | 'tv';
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const ScrollableList: React.FC<ScrollableListProps> = ({ 
  title, 
  items, 
  type, 
  loading = false, 
  size = 'medium' 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = size === 'large' ? 320 : size === 'medium' ? 240 : 180;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className="flex space-x-4 overflow-hidden">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="flex-shrink-0 animate-pulse">
              <div className="bg-gray-700 w-48 aspect-[2/3] rounded-xl mb-4"></div>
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
    <div className="mb-12 group">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => scroll('left')}
            className="p-2 bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 text-white rounded-full transition-all duration-300"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 text-white rounded-full transition-all duration-300"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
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

export default ScrollableList;