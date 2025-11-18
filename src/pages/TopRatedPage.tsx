import React, { useState, useEffect } from 'react';
import { Star, Film, Tv } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import { Movie, TVShow } from '../types';
import { tmdbService } from '../services/tmdb';

const TopRatedPage: React.FC = () => {
  const [content, setContent] = useState<(Movie | TVShow)[]>([]);
  const [activeTab, setActiveTab] = useState<'movies' | 'tv'>('movies');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchContent();
  }, [activeTab, page]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = activeTab === 'movies' 
        ? await tmdbService.getTopRatedMovies(page)
        : await tmdbService.getTopRatedTVShows(page);
      
      setContent(response.results);
    } catch (err) {
      setError('Failed to load content. Please try again later.');
      console.error('Error fetching top rated content:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: 'movies' | 'tv') => {
    setActiveTab(tab);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Star className="h-8 w-8 text-orange-600 fill-current" />
            <h1 className="text-3xl font-bold text-white">Top Rated</h1>
          </div>
          <p className="text-gray-400">
            The highest rated movies and TV shows
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg inline-flex">
            <button
              onClick={() => handleTabChange('movies')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-all duration-300 ${
                activeTab === 'movies'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Film className="h-4 w-4" />
              <span className="font-medium">Movies</span>
            </button>
            <button
              onClick={() => handleTabChange('tv')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-all duration-300 ${
                activeTab === 'tv'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Tv className="h-4 w-4" />
              <span className="font-medium">TV Shows</span>
            </button>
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
          <LoadingSpinner text={`Loading top rated ${activeTab}...`} />
        ) : (
          <MovieGrid
            title={`Top Rated ${activeTab === 'movies' ? 'Movies' : 'TV Shows'}`}
            items={content}
            type={activeTab === 'movies' ? 'movie' : 'tv'}
            size="medium"
          />
        )}

        {/* Load More Button */}
        {!loading && content.length > 0 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setPage(prev => prev + 1)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopRatedPage;