import React, { useState, useEffect } from 'react';
import { Tv, TrendingUp, Star, Radio, Clock } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import { TVShow, Genre } from '../types';
import { tmdbService } from '../services/tmdb';

const TVShowsPage: React.FC = () => {
  const [tvShows, setTvShows] = useState<TVShow[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('popular');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const categories = [
    { id: 'popular', label: 'Popular', icon: TrendingUp },
    { id: 'top_rated', label: 'Top Rated', icon: Star },
    { id: 'on_the_air', label: 'On The Air', icon: Radio },
    { id: 'airing_today', label: 'Airing Today', icon: Clock },
  ];

  useEffect(() => {
    fetchGenres();
  }, []);

  useEffect(() => {
    fetchTVShows();
  }, [selectedCategory, selectedGenre, page]);

  const fetchGenres = async () => {
    try {
      const response = await tmdbService.getTVGenres();
      setGenres(response.genres);
    } catch (err) {
      console.error('Error fetching genres:', err);
    }
  };

  const fetchTVShows = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let response;
      
      if (selectedGenre) {
        response = await tmdbService.discoverTVShows({
          genre: selectedGenre,
          sortBy: 'popularity.desc',
          page
        });
      } else {
        switch (selectedCategory) {
          case 'popular':
            response = await tmdbService.getPopularTVShows(page);
            break;
          case 'top_rated':
            response = await tmdbService.getTopRatedTVShows(page);
            break;
          case 'on_the_air':
            response = await tmdbService.getOnTheAirTVShows(page);
            break;
          case 'airing_today':
            response = await tmdbService.getAiringTodayTVShows(page);
            break;
          default:
            response = await tmdbService.getPopularTVShows(page);
        }
      }
      
      setTvShows(response.results);
    } catch (err) {
      setError('Failed to load TV shows. Please try again later.');
      console.error('Error fetching TV shows:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedGenre(null);
    setPage(1);
  };

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setPage(1);
  };

  const getCurrentTitle = () => {
    if (selectedGenre) {
      const genre = genres.find(g => g.id === selectedGenre);
      return `${genre?.name} TV Shows`;
    }
    return categories.find(cat => cat.id === selectedCategory)?.label + ' TV Shows' || 'TV Shows';
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Tv className="h-8 w-8 text-orange-600" />
            <h1 className="text-3xl font-bold text-white">TV Shows</h1>
          </div>
          <p className="text-gray-400">
            Explore the best TV shows and series
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-6">
          {/* Category Filters */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
            <div className="flex flex-wrap gap-3">
              {categories.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleCategoryChange(id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    selectedCategory === id && !selectedGenre
                      ? 'bg-orange-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Genre Filters */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Genres</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleGenreChange(null)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  !selectedGenre
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                All Genres
              </button>
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => handleGenreChange(genre.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    selectedGenre === genre.id
                      ? 'bg-orange-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-900 bg-opacity-50 border border-red-500 rounded-lg p-4 mb-8">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <LoadingSpinner text="Loading TV shows..." />
        ) : (
          <MovieGrid
            title={getCurrentTitle()}
            items={tvShows}
            type="tv"
            size="medium"
          />
        )}

        {/* Load More Button */}
        {!loading && tvShows.length > 0 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setPage(prev => prev + 1)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Load More TV Shows
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TVShowsPage;