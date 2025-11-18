import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Play } from 'lucide-react';
import { Movie, TVShow } from '../types';
import { tmdbService } from '../services/tmdb';

interface MovieCardProps {
  item: Movie | TVShow;
  type?: 'movie' | 'tv';
  size?: 'small' | 'medium' | 'large';
}

const MovieCard: React.FC<MovieCardProps> = ({ item, type, size = 'medium' }) => {
  const isMovie = 'title' in item;
  const title = isMovie ? item.title : item.name;
  const releaseDate = isMovie ? item.release_date : item.first_air_date;
  const mediaType = type || (isMovie ? 'movie' : 'tv');
  
  const sizeClasses = {
    small: 'w-40',
    medium: 'w-48',
    large: 'w-56'
  };

  const imageSize = size === 'large' ? 'w342' : 'w185';

  return (
    <Link
      to={`/${mediaType}/${item.id}`}
      className={`${sizeClasses[size]} flex-shrink-0 group cursor-pointer`}
    >
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-gray-800 to-gray-900 shadow-lg transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-2xl">
        {/* Poster Image */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={tmdbService.getImageUrl(item.poster_path, imageSize)}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-orange-600 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                <Play className="h-6 w-6 text-white fill-current" />
              </div>
            </div>
          </div>

          {/* Rating Badge */}
          {item.vote_average > 0 && (
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center space-x-1">
              <Star className="h-3 w-3 text-yellow-500 fill-current" />
              <span className="text-xs font-bold text-white">
                {tmdbService.formatRating(item.vote_average)}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-white font-bold text-sm leading-tight mb-2 line-clamp-2 group-hover:text-orange-400 transition-colors duration-300">
            {title}
          </h3>
          
          {releaseDate && (
            <div className="flex items-center text-gray-400 text-xs mb-2">
              <Calendar className="h-3 w-3 mr-1" />
              <span>{new Date(releaseDate).getFullYear()}</span>
            </div>
          )}

          {/* Genres Preview */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="capitalize">
              {mediaType === 'movie' ? 'Movie' : 'TV Show'}
            </span>
            {item.vote_count > 0 && (
              <span>{item.vote_count.toLocaleString()} votes</span>
            )}
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none" />
      </div>
    </Link>
  );
};

export default MovieCard;