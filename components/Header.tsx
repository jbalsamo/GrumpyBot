
import React from 'react';
import { Theme } from '../types';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  onCheerUp: () => void;
  isLoading: boolean;
}

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-1.383-.597 15.185 15.185 0 0 1-2.043-1.34c-.042-.032-.083-.065-.125-.097A15.032 15.032 0 0 1 3 10.375V6.5A2.5 2.5 0 0 1 5.5 4h.034c1.006 0 1.903.59 2.368 1.506A2.48 2.48 0 0 1 10 4.5h.034c1.006 0 1.903.59 2.368 1.506A2.48 2.48 0 0 1 14.5 4h.034c1.38 0 2.5 1.12 2.5 2.5v3.875a15.032 15.032 0 0 1-2.932 7.558c-.042.032-.083.065-.125.097a15.185 15.185 0 0 1-2.043 1.34 15.247 15.247 0 0 1-1.383.597l-.022.012-.007.003-.001.001a.752.752 0 0 1-.704 0l-.001-.001Z" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onCheerUp, isLoading }) => {
  return (
    <header className="flex-shrink-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between shadow-md z-10">
      <div className="flex items-center gap-3">
        <span className="text-2xl" role="img" aria-label="grumpy face">😠</span>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          GrumpyBot
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onCheerUp}
          disabled={isLoading}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-pink-500 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          aria-label="Cheer up the bot"
          title="Attempt to cheer up the bot"
        >
          <HeartIcon className="w-6 h-6" />
        </button>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
};
