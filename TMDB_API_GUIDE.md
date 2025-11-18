# TMDB API Service - Implementation Guide

This project now implements the TMDB (The Movie Database) API according to their official documentation and best practices.

## 🔑 Authentication Setup

### Step 1: Get Your API Read Access Token

1. Visit [TMDB](https://www.themoviedb.org/) and create an account
2. Go to your [Account Settings](https://www.themoviedb.org/settings/api)
3. Click on "Create" under the API section
4. Copy your **API Read Access Token** (not the API Key)

### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and replace the placeholder with your actual token:
   ```
   VITE_TMDB_ACCESS_TOKEN=your_actual_token_here
   ```

3. Add `.env` to your `.gitignore` file (if not already present)

## 🚀 What's New

### Modern Authentication
- ✅ **Bearer Token Authentication**: Uses the recommended Bearer token method instead of query parameters
- ✅ **Environment Variables**: Secure token management through environment variables
- ✅ **Error Handling**: Specific error messages for different HTTP status codes (401, 404, 429, etc.)

### Enhanced Features
- ✅ **Rate Limiting Awareness**: Built-in understanding of TMDB's 40 requests per 10 seconds limit
- ✅ **Proper Headers**: Includes correct Content-Type and Accept headers
- ✅ **Configuration Methods**: Access to TMDB's configuration endpoints
- ✅ **TypeScript Support**: Full TypeScript integration with proper typing

### API Compliance
- ✅ **Official Documentation**: Follows [TMDB's official getting started guide](https://developer.themoviedb.org/docs/getting-started)
- ✅ **Best Practices**: Implements recommended authentication methods
- ✅ **Future-Proof**: Compatible with both v3 and v4 authentication

## 📖 Usage Examples

### Basic Usage
```typescript
import { tmdbService } from './services/tmdb';

// Get popular movies
const movies = await tmdbService.getPopularMovies();

// Search for content
const searchResults = await tmdbService.searchMulti('Inception');

// Get movie details
const movieDetails = await tmdbService.getMovieDetails(550);
```

### Error Handling
```typescript
try {
  const movies = await tmdbService.getPopularMovies();
  console.log(movies);
} catch (error) {
  if (error.message.includes('Invalid API token')) {
    console.error('Please check your TMDB access token in .env file');
  } else if (error.message.includes('Rate limit exceeded')) {
    console.error('Too many requests. Please wait before retrying.');
  } else {
    console.error('API Error:', error.message);
  }
}
```

### Configuration
```typescript
// Get TMDB configuration
const config = await tmdbService.getConfiguration();

// Get available countries
const countries = await tmdbService.getCountries();

// Check rate limiting info
const rateLimit = TMDBService.getRateLimitInfo();
console.log(`Rate limit: ${rateLimit.requestsPerWindow} requests per ${rateLimit.windowMs}ms`);
```

## 🔧 Available Methods

### Movies
- `getTrendingMovies(timeWindow)` - Get trending movies
- `getPopularMovies(page)` - Get popular movies
- `getTopRatedMovies(page)` - Get top-rated movies
- `getNowPlayingMovies(page)` - Get now playing movies
- `getUpcomingMovies(page)` - Get upcoming movies
- `getMovieDetails(id)` - Get detailed movie information
- `getMovieCredits(id)` - Get movie cast and crew
- `getMovieVideos(id)` - Get movie trailers and videos
- `getMovieReviews(id)` - Get movie reviews
- `getSimilarMovies(id)` - Get similar movies
- `getRecommendedMovies(id)` - Get recommended movies

### TV Shows
- `getTrendingTVShows(timeWindow)` - Get trending TV shows
- `getPopularTVShows(page)` - Get popular TV shows
- `getTopRatedTVShows(page)` - Get top-rated TV shows
- `getOnTheAirTVShows(page)` - Get currently airing TV shows
- `getAiringTodayTVShows(page)` - Get TV shows airing today
- `getTVShowDetails(id)` - Get detailed TV show information
- `getTVShowCredits(id)` - Get TV show cast and crew
- `getTVShowVideos(id)` - Get TV show trailers and videos
- `getTVShowReviews(id)` - Get TV show reviews
- `getSimilarTVShows(id)` - Get similar TV shows
- `getRecommendedTVShows(id)` - Get recommended TV shows

### Search & Discovery
- `searchMulti(query, page)` - Search across movies, TV shows, and people
- `searchMovies(query, page)` - Search for movies
- `searchTVShows(query, page)` - Search for TV shows
- `discoverMovies(params)` - Discover movies with filters
- `discoverTVShows(params)` - Discover TV shows with filters

### Genres & Configuration
- `getMovieGenres()` - Get movie genres
- `getTVGenres()` - Get TV show genres
- `getConfiguration()` - Get API configuration
- `getCountries()` - Get available countries
- `getLanguages()` - Get available languages
- `getTimezones()` - Get available timezones

### Utilities
- `getImageUrl(path, size)` - Generate image URLs
- `getBackdropUrl(path, size)` - Generate backdrop URLs
- `formatDate(dateString)` - Format dates
- `formatRuntime(minutes)` - Format runtime
- `formatRating(rating)` - Format ratings

## 📋 Migration Notes

If you're upgrading from the previous implementation:

1. **Environment Setup**: Add your TMDB access token to environment variables
2. **Error Handling**: Update error handling to use the new specific error messages
3. **Rate Limiting**: Be aware of the 40 requests per 10 seconds limit
4. **Authentication**: The service now uses Bearer token authentication automatically

## 🔐 Security Best Practices

- ✅ Never commit your `.env` file to version control
- ✅ Use environment variables for all sensitive data
- ✅ Rotate your access tokens periodically
- ✅ Monitor your API usage to stay within rate limits
- ✅ Use HTTPS for all API requests (handled automatically)

## 📚 Additional Resources

- [TMDB API Documentation](https://developer.themoviedb.org/docs/getting-started)
- [TMDB Authentication Guide](https://developer.themoviedb.org/docs/authentication-application)
- [TMDB Rate Limiting](https://developer.themoviedb.org/docs/rate-limiting)
- [TMDB API Reference](https://developer.themoviedb.org/reference/intro/getting-started)