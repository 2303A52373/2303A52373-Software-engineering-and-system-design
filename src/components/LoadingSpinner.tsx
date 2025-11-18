import React from 'react';
import { Film } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'medium', 
  text = 'Loading...' 
}) => {
  const sizeClasses = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12',
    large: 'h-16 w-16'
  };

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className={`${sizeClasses[size]} text-orange-600 animate-spin`}>
          <Film className="w-full h-full" />
        </div>
        <div className="absolute inset-0 bg-orange-600 rounded-full opacity-20 animate-ping"></div>
      </div>
      {text && (
        <p className="mt-4 text-gray-400 font-medium">{text}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;