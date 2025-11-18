import React from 'react';
import { Heart, Film } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          {/* Main Credits */}
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-lg">Designed By</span>
            <span className="text-xl font-bold text-orange-400 hover:text-orange-300 transition-colors duration-300">
              Deekshith
            </span>
            <span className="text-lg">with</span>
            <Heart className="h-5 w-5 text-red-500 fill-current animate-pulse hover:scale-110 transition-transform duration-300" />
          </div>
          
          {/* Brand Section */}
          <div className="flex items-center space-x-2 text-gray-400">
            <Film className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium">CineDB</span>
            <span className="text-xs">•</span>
            <span className="text-xs">Your Ultimate Movie Database</span>
          </div>
          
          {/* Copyright */}
          <div className="text-gray-400 text-sm">
            © {currentYear} CineDB. All rights reserved.
          </div>
          
          {/* Additional Info */}
          <div className="text-gray-500 text-xs text-center">
            Powered by TMDB API • Built with React & TypeScript
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;