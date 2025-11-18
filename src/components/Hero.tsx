import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Calendar } from 'lucide-react';
import { Movie, TVShow } from '../types';
import { tmdbService } from '../services/tmdb';

interface HeroProps {
  items: (Movie | TVShow)[];
}

const Hero: React.FC<HeroProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (items.length > 0) {
      setIsLoaded(true);
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [items]);

  if (!items.length || !isLoaded) {
    return (
      <div className="relative h-[70vh] bg-gradient-to-r from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="animate-pulse text-white">Loading...</div>
      </div>
    );
  }

  const currentItem = items[currentIndex];
  const isMovie = 'title' in currentItem;
  const title = isMovie ? currentItem.title : currentItem.name;
  const releaseDate = isMovie ? currentItem.release_date : currentItem.first_air_date;
  const mediaType = isMovie ? 'movie' : 'tv';

  return (
    <div className="relative h-[70vh] overflow-hidden">
      {/* Background Images */}
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={tmdbService.getBackdropUrl(item.backdrop_path, 'original')}
            alt={isMovie ? item.title : (item as TVShow).name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-orange-600 text-white">
                {mediaType === 'movie' ? 'Featured Movie' : 'Featured TV Show'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {title}
            </h1>

            {/* Meta Info */}
            <div className="flex items-center space-x-6 mb-6 text-gray-300">
              {currentItem.vote_average > 0 && (
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold text-white">
                    {tmdbService.formatRating(currentItem.vote_average)}
                  </span>
                  <span className="text-sm">
                    ({currentItem.vote_count.toLocaleString()})
                  </span>
                </div>
              )}
              
              {releaseDate && (
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(releaseDate).getFullYear()}</span>
                </div>
              )}
            </div>

            {/* Overview */}
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
              {currentItem.overview.length > 200 
                ? `${currentItem.overview.substring(0, 200)}...` 
                : currentItem.overview}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={`/${mediaType}/${currentItem.id}`}
                className="inline-flex items-center justify-center px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Play className="h-5 w-5 mr-2 fill-current" />
                Watch Now
              </Link>
              
              <Link
                to={`/${mediaType}/${currentItem.id}`}
                className="inline-flex items-center justify-center px-8 py-4 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-white font-semibold rounded-lg transition-all duration-300 border border-white border-opacity-30"
              >
                <Info className="h-5 w-5 mr-2" />
                More Info
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {items.slice(0, 5).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-orange-600 w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;