import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  Calendar, 
  Tv, 
  Globe, 
  Play, 
  ArrowLeft,
  Users,
  MessageSquare,
  ThumbsUp,
  Clock
} from 'lucide-react';
import ScrollableList from '../components/ScrollableList';
import LoadingSpinner from '../components/LoadingSpinner';
import { TVShowDetails, Credits, Videos, Reviews } from '../types';
import { tmdbService } from '../services/tmdb';

const TVShowDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [tvShow, setTVShow] = useState<TVShowDetails | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [videos, setVideos] = useState<Videos | null>(null);
  const [reviews, setReviews] = useState<Reviews | null>(null);
  const [similarShows, setSimilarShows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchTVShowDetails(parseInt(id));
    }
  }, [id]);

  const fetchTVShowDetails = async (showId: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const [showData, creditsData, videosData, reviewsData, similarData] = await Promise.all([
        tmdbService.getTVShowDetails(showId),
        tmdbService.getTVShowCredits(showId),
        tmdbService.getTVShowVideos(showId),
        tmdbService.getTVShowReviews(showId),
        tmdbService.getSimilarTVShows(showId),
      ]);

      setTVShow(showData);
      setCredits(creditsData);
      setVideos(videosData);
      setReviews(reviewsData);
      setSimilarShows(similarData.results);
    } catch (err) {
      setError('Failed to load TV show details. Please try again later.');
      console.error('Error fetching TV show details:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading TV show details..." />
      </div>
    );
  }

  if (error || !tvShow) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-xl mb-4">{error || 'TV show not found'}</p>
          <Link 
            to="/"
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors duration-300"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  const mainTrailer = videos?.results?.find(video => 
    video.type === 'Trailer' && video.site === 'YouTube'
  );

  const creators = tvShow.created_by || [];
  const mainCast = credits?.cast?.slice(0, 6) || [];
  const averageRuntime = tvShow.episode_run_time?.[0] || 0;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src={tmdbService.getBackdropUrl(tvShow.backdrop_path, 'original')}
            alt={tvShow.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Back Button */}
        <div className="absolute top-24 left-4 z-10">
          <Link
            to="/"
            className="flex items-center space-x-2 bg-black bg-opacity-50 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-opacity-70 transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Poster */}
              <div className="lg:col-span-3">
                <img
                  src={tmdbService.getImageUrl(tvShow.poster_path, 'w500')}
                  alt={tvShow.name}
                  className="w-full max-w-sm mx-auto lg:mx-0 rounded-xl shadow-2xl"
                />
              </div>

              {/* Details */}
              <div className="lg:col-span-9 space-y-6">
                <div>
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    {tvShow.name}
                  </h1>
                  {tvShow.tagline && (
                    <p className="text-xl text-orange-400 font-medium italic mb-4">
                      "{tvShow.tagline}"
                    </p>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-6 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="font-semibold text-white text-lg">
                      {tmdbService.formatRating(tvShow.vote_average)}
                    </span>
                    <span className="text-sm">({tvShow.vote_count.toLocaleString()})</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>{tmdbService.formatDate(tvShow.first_air_date)}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Tv className="h-5 w-5" />
                    <span>{tvShow.number_of_seasons} Season{tvShow.number_of_seasons > 1 ? 's' : ''}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">{tvShow.number_of_episodes} Episodes</span>
                  </div>

                  {averageRuntime > 0 && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5" />
                      <span>{averageRuntime}min/episode</span>
                    </div>
                  )}
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-2">
                  {tvShow.genres.map(genre => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-medium"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>

                {/* Status & Networks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-white font-semibold mb-2">Status</h3>
                    <p className="text-gray-300">{tvShow.status}</p>
                  </div>
                  
                  {tvShow.networks.length > 0 && (
                    <div>
                      <h3 className="text-white font-semibold mb-2">Network</h3>
                      <p className="text-gray-300">
                        {tvShow.networks.map(network => network.name).join(', ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Overview */}
                <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                  {tvShow.overview}
                </p>

                {/* Creators & Cast Preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {creators.length > 0 && (
                    <div>
                      <h3 className="text-white font-semibold mb-2">Created by</h3>
                      <p className="text-gray-300">
                        {creators.map(creator => creator.name).join(', ')}
                      </p>
                    </div>
                  )}
                  
                  {mainCast.length > 0 && (
                    <div>
                      <h3 className="text-white font-semibold mb-2">Starring</h3>
                      <p className="text-gray-300">
                        {mainCast.slice(0, 3).map(actor => actor.name).join(', ')}
                        {mainCast.length > 3 && ' and more...'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  {mainTrailer && (
                    <a
                      href={`https://www.youtube.com/watch?v=${mainTrailer.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <Play className="h-5 w-5 mr-2 fill-current" />
                      Watch Trailer
                    </a>
                  )}
                  
                  {tvShow.homepage && (
                    <a
                      href={tvShow.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-8 py-4 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-white font-semibold rounded-lg transition-all duration-300 border border-white border-opacity-30"
                    >
                      <Globe className="h-5 w-5 mr-2" />
                      Official Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Seasons */}
        {tvShow.seasons && tvShow.seasons.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Seasons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tvShow.seasons.filter(season => season.season_number > 0).map(season => (
                <div key={season.id} className="bg-gray-800 rounded-lg p-4">
                  <img
                    src={tmdbService.getImageUrl(season.poster_path, 'w185')}
                    alt={season.name}
                    className="w-full aspect-[2/3] object-cover rounded-lg mb-3"
                  />
                  <h3 className="text-white font-semibold mb-1">{season.name}</h3>
                  <p className="text-gray-400 text-sm mb-2">
                    {season.episode_count} Episodes
                  </p>
                  {season.air_date && (
                    <p className="text-gray-400 text-sm">
                      {tmdbService.formatDate(season.air_date)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cast Section */}
        {mainCast.length > 0 && (
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <Users className="h-6 w-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-white">Cast</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {mainCast.map(actor => (
                <div key={actor.id} className="text-center">
                  <img
                    src={tmdbService.getImageUrl(actor.profile_path, 'w185')}
                    alt={actor.name}
                    className="w-full aspect-[2/3] object-cover rounded-lg mb-3"
                  />
                  <h3 className="text-white font-medium text-sm mb-1">{actor.name}</h3>
                  <p className="text-gray-400 text-xs">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Reviews Section */}
        {reviews && reviews.results.length > 0 && (
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <MessageSquare className="h-6 w-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-white">Reviews</h2>
            </div>
            <div className="space-y-6">
              {reviews.results.slice(0, 3).map(review => (
                <div key={review.id} className="bg-gray-800 rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {review.author.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{review.author}</h3>
                      <p className="text-gray-400 text-sm">
                        {tmdbService.formatDate(review.created_at)}
                      </p>
                    </div>
                    {review.author_details.rating && (
                      <div className="flex items-center space-x-1 ml-auto">
                        <ThumbsUp className="h-4 w-4 text-green-500" />
                        <span className="text-green-500 font-semibold">
                          {review.author_details.rating}/10
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {review.content.length > 300 
                      ? `${review.content.substring(0, 300)}...` 
                      : review.content}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar TV Shows */}
        {similarShows.length > 0 && (
          <ScrollableList
            title="Similar TV Shows"
            items={similarShows}
            type="tv"
          />
        )}
      </div>
    </div>
  );
};

export default TVShowDetailsPage;