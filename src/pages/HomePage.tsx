import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ScrollableList from '../components/ScrollableList';
import LoadingSpinner from '../components/LoadingSpinner';
import { Movie, TVShow } from '../types';
import { tmdbService } from '../services/tmdb';

const HomePage: React.FC = () => {
  const [heroItems, setHeroItems] = useState<(Movie | TVShow)[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [trendingTVShows, setTrendingTVShows] = useState<TVShow[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState<Movie[]>([]);
  const [popularTVShows, setPopularTVShows] = useState<TVShow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [
          trendingMoviesRes,
          trendingTVRes,
          popularMoviesRes,
          topRatedMoviesRes,
          nowPlayingRes,
          popularTVRes,
        ] = await Promise.all([
          tmdbService.getTrendingMovies('week'),
          tmdbService.getTrendingTVShows('week'),
          tmdbService.getPopularMovies(),
          tmdbService.getTopRatedMovies(),
          tmdbService.getNowPlayingMovies(),
          tmdbService.getPopularTVShows(),
        ]);

        setTrendingMovies(trendingMoviesRes.results);
        setTrendingTVShows(trendingTVRes.results);
        setPopularMovies(popularMoviesRes.results);
        setTopRatedMovies(topRatedMoviesRes.results);
        setNowPlayingMovies(nowPlayingRes.results);
        setPopularTVShows(popularTVRes.results);
        
        // Combine top trending items for hero
        const combinedTrending = [
          ...trendingMoviesRes.results.slice(0, 5),
          ...trendingTVRes.results.slice(0, 5)
        ].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
        
        setHeroItems(combinedTrending);
        
      } catch (err) {
        setError('Failed to load content. Please try again later.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading amazing content..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-xl mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      {heroItems.length > 0 && <Hero items={heroItems} />}

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <ScrollableList
          title="Trending Movies"
          items={trendingMovies}
          type="movie"
        />

        <ScrollableList
          title="Trending TV Shows"
          items={trendingTVShows}
          type="tv"
        />

        <ScrollableList
          title="Now Playing in Theaters"
          items={nowPlayingMovies}
          type="movie"
        />

        <ScrollableList
          title="Popular Movies"
          items={popularMovies}
          type="movie"
        />

        <ScrollableList
          title="Top Rated Movies"
          items={topRatedMovies}
          type="movie"
        />

        <ScrollableList
          title="Popular TV Shows"
          items={popularTVShows}
          type="tv"
        />
      </div>
    </div>
  );
};

export default HomePage;