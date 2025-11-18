import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import { Movie, TVShow } from '../types';
import { tmdbService } from '../services/tmdb';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchResults, setSearchResults] = useState<(Movie | TVShow)[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentQuery, setCurrentQuery] = useState('');

  useEffect(() => {
    if (query && query !== currentQuery) {
      setCurrentQuery(query);
      searchContent(query);
    }
  }, [query, currentQuery]);

  const searchContent = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      setError(null);
      
      const results = await tmdbService.searchMulti(searchQuery);
      setSearchResults(results.results.filter(item => 
        item.poster_path && (('title' in item) || ('name' in item))
      ));
      
    } catch (err) {
      setError('Failed to search content. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!query) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <Search className="h-24 w-24 text-gray-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-white mb-4">
              Search Movies & TV Shows
            </h1>
            <p className="text-gray-400 text-lg">
              Use the search bar above to find your favorite content
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Search Results
          </h1>
          <p className="text-gray-400">
            {loading ? 'Searching...' : `Results for "${query}"`}
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-900 bg-opacity-50 border border-red-500 rounded-lg p-4 mb-8">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSpinner text="Searching for content..." />}

        {/* Results */}
        {!loading && searchResults.length > 0 && (
          <MovieGrid
            title={`Found ${searchResults.length} results`}
            items={searchResults}
            size="medium"
          />
        )}

        {/* No Results */}
        {!loading && searchResults.length === 0 && query && !error && (
          <div className="text-center py-20">
            <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">
              No Results Found
            </h2>
            <p className="text-gray-400 mb-8">
              We couldn't find any movies or TV shows matching "{query}".
            </p>
            <div className="text-gray-400">
              <p className="mb-2">Try:</p>
              <ul className="text-left inline-block space-y-1">
                <li>• Checking your spelling</li>
                <li>• Using different keywords</li>
                <li>• Searching for partial titles</li>
                <li>• Using more general terms</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;