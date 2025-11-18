import { Movie, TVShow, MovieDetails, TVShowDetails, Credits, Videos, Reviews, TMDBResponse, Genre } from '../types';

/**
 * TMDB API Service
 * 
 * This service implements the TMDB (The Movie Database) API v3 using modern
 * authentication practices as documented at https://developer.themoviedb.org/docs/getting-started
 * 
 * Features:
 * - Bearer token authentication (recommended by TMDB)
 * - Proper error handling with specific HTTP status codes
 * - Rate limiting awareness (40 requests per 10 seconds)
 * - Environment variable support for secure token management
 * - TypeScript support with proper typing
 * - Comprehensive movie, TV show, and search functionality
 * 
 * @see https://developer.themoviedb.org/docs/getting-started
 * @see https://developer.themoviedb.org/docs/authentication-application
 */

// TMDB API Configuration
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Get API Read Access Token from environment variables
// For production, this should be stored in environment variables
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN || 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2ZGQ3ZDQwZjk2ZmQ3NzgyYmYyYzkwMGYzNzYzNGI2MyIsIm5iZiI6MTc1NzY3OTUwMS4yOTYsInN1YiI6IjY4YzQwZjhkOGE0YzVlMDdjOTE5OWUyMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ru7MjBsO-EqpZ8cnvUJxQyEogqOkceNZJ_bsvmBEBH0';

// Rate limiting configuration (TMDB allows 40 requests per 10 seconds)
const RATE_LIMIT = {
  requestsPerWindow: 40,
  windowMs: 10000, // 10 seconds
};

/**
 * TMDB API Service Class
 * 
 * Provides a comprehensive interface to The Movie Database API v3
 * with proper authentication, error handling, and rate limiting considerations.
 */
/**
 * TMDB API Service Class
 * 
 * Provides a comprehensive interface to The Movie Database API v3
 * with proper authentication, error handling, and rate limiting considerations.
 */
class TMDBService {
  /**
   * Generic method to fetch data from TMDB API using Bearer token authentication
   * 
   * @param endpoint - API endpoint (e.g., '/movie/popular')
   * @param additionalParams - Optional query parameters as string
   * @returns Promise with typed response data
   * @throws Error with specific message for different HTTP status codes
   */
  private async fetchData<T>(endpoint: string, additionalParams?: string): Promise<T> {
    try {
      // Construct URL with additional parameters if provided
      const url = additionalParams 
        ? `${BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}${additionalParams}`
        : `${BASE_URL}${endpoint}`;
      
      // Use Bearer token authentication as recommended by TMDB
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        // Handle specific HTTP error codes
        switch (response.status) {
          case 401:
            throw new Error('Invalid API token. Please check your TMDB access token.');
          case 404:
            throw new Error('Resource not found.');
          case 429:
            throw new Error('Rate limit exceeded. Please wait before making more requests.');
          default:
            throw new Error(`TMDB API Error: ${response.status} - ${response.statusText}`);
        }
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred while fetching data from TMDB.');
    }
  }

  // Movies
  async getTrendingMovies(timeWindow: 'day' | 'week' = 'week'): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/trending/movie/${timeWindow}`);
  }

  async getPopularMovies(page: number = 1): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/popular`, `page=${page}`);
  }

  async getTopRatedMovies(page: number = 1): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/top_rated`, `page=${page}`);
  }

  async getNowPlayingMovies(page: number = 1): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/now_playing`, `page=${page}`);
  }

  async getUpcomingMovies(page: number = 1): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/upcoming`, `page=${page}`);
  }

  async getMovieDetails(id: number): Promise<MovieDetails> {
    return this.fetchData(`/movie/${id}`);
  }

  async getMovieCredits(id: number): Promise<Credits> {
    return this.fetchData(`/movie/${id}/credits`);
  }

  async getMovieVideos(id: number): Promise<Videos> {
    return this.fetchData(`/movie/${id}/videos`);
  }

  async getMovieReviews(id: number): Promise<Reviews> {
    return this.fetchData(`/movie/${id}/reviews`);
  }

  async getSimilarMovies(id: number): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/${id}/similar`);
  }

  async getRecommendedMovies(id: number): Promise<TMDBResponse<Movie>> {
    return this.fetchData(`/movie/${id}/recommendations`);
  }

  // TV Shows
  async getTrendingTVShows(timeWindow: 'day' | 'week' = 'week'): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/trending/tv/${timeWindow}`);
  }

  async getPopularTVShows(page: number = 1): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/popular`, `page=${page}`);
  }

  async getTopRatedTVShows(page: number = 1): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/top_rated`, `page=${page}`);
  }

  async getOnTheAirTVShows(page: number = 1): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/on_the_air`, `page=${page}`);
  }

  async getAiringTodayTVShows(page: number = 1): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/airing_today`, `page=${page}`);
  }

  async getTVShowDetails(id: number): Promise<TVShowDetails> {
    return this.fetchData(`/tv/${id}`);
  }

  async getTVShowCredits(id: number): Promise<Credits> {
    return this.fetchData(`/tv/${id}/credits`);
  }

  async getTVShowVideos(id: number): Promise<Videos> {
    return this.fetchData(`/tv/${id}/videos`);
  }

  async getTVShowReviews(id: number): Promise<Reviews> {
    return this.fetchData(`/tv/${id}/reviews`);
  }

  async getSimilarTVShows(id: number): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/${id}/similar`);
  }

  async getRecommendedTVShows(id: number): Promise<TMDBResponse<TVShow>> {
    return this.fetchData(`/tv/${id}/recommendations`);
  }

  // Search
  async searchMulti(query: string, page: number = 1): Promise<TMDBResponse<Movie | TVShow>> {
    const params = `query=${encodeURIComponent(query)}&page=${page}`;
    return this.fetchData(`/search/multi`, params);
  }

  async searchMovies(query: string, page: number = 1): Promise<TMDBResponse<Movie>> {
    const params = `query=${encodeURIComponent(query)}&page=${page}`;
    return this.fetchData(`/search/movie`, params);
  }

  async searchTVShows(query: string, page: number = 1): Promise<TMDBResponse<TVShow>> {
    const params = `query=${encodeURIComponent(query)}&page=${page}`;
    return this.fetchData(`/search/tv`, params);
  }

  // Genres
  async getMovieGenres(): Promise<{ genres: Genre[] }> {
    return this.fetchData('/genre/movie/list');
  }

  async getTVGenres(): Promise<{ genres: Genre[] }> {
    return this.fetchData('/genre/tv/list');
  }

  async discoverMovies(params: {
    genre?: number;
    year?: number;
    sortBy?: string;
    page?: number;
  }): Promise<TMDBResponse<Movie>> {
    const queryParams = new URLSearchParams();
    if (params.genre) queryParams.append('with_genres', params.genre.toString());
    if (params.year) queryParams.append('year', params.year.toString());
    if (params.sortBy) queryParams.append('sort_by', params.sortBy);
    if (params.page) queryParams.append('page', params.page.toString());
    
    return this.fetchData(`/discover/movie`, queryParams.toString());
  }

  async discoverTVShows(params: {
    genre?: number;
    year?: number;
    sortBy?: string;
    page?: number;
  }): Promise<TMDBResponse<TVShow>> {
    const queryParams = new URLSearchParams();
    if (params.genre) queryParams.append('with_genres', params.genre.toString());
    if (params.year) queryParams.append('first_air_date_year', params.year.toString());
    if (params.sortBy) queryParams.append('sort_by', params.sortBy);
    if (params.page) queryParams.append('page', params.page.toString());
    
    return this.fetchData(`/discover/tv`, queryParams.toString());
  }

  // Utility methods
  getImageUrl(path: string | null, size: 'w185' | 'w342' | 'w500' | 'w780' | 'w1280' | 'original' = 'w500'): string {
    if (!path) return '/placeholder.jpg';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  }

  getBackdropUrl(path: string | null, size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'): string {
    if (!path) return '/placeholder-backdrop.jpg';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  formatRuntime(minutes: number): string {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  }

  formatRating(rating: number): string {
    return (rating / 10).toFixed(1);
  }

  // Configuration methods (useful for getting static data)
  async getConfiguration(): Promise<any> {
    return this.fetchData('/configuration');
  }

  async getCountries(): Promise<any> {
    return this.fetchData('/configuration/countries');
  }

  async getLanguages(): Promise<any> {
    return this.fetchData('/configuration/languages');
  }

  async getTimezones(): Promise<any> {
    return this.fetchData('/configuration/timezones');
  }

  // Additional utility methods
  static isValidAccessToken(token: string): boolean {
    // Basic validation for TMDB access token format
    return Boolean(token && token.length > 0 && !token.includes('your_token_here'));
  }

  static getRateLimitInfo() {
    return RATE_LIMIT;
  }
}

export const tmdbService = new TMDBService();