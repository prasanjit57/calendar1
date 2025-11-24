import React from 'react';

const ThemeToggle = ({ theme, onToggle }) => {
  return (
    <button 
      className="theme-toggle" 
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path 
            d="M10 3V1M10 19V17M17 10H19M1 10H3M15.5 15.5L16.9 16.9M3.1 3.1L4.5 4.5M15.5 4.5L16.9 3.1M3.1 16.9L4.5 15.5M14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path 
            d="M17 10.5C16.4 12.8 14.6 14.6 12.3 15.2C8.7 16.2 5.2 14.2 4.2 10.6C3.6 8.3 4.3 5.9 6 4.3C6.4 3.9 6.3 3.3 5.8 3.1C5.6 3 5.3 3 5.1 3.1C2.4 4.7 1 7.6 1.5 10.8C2.2 15.2 6 18.4 10.5 18.5C14.6 18.6 18.1 15.7 18.9 11.7C19.1 10.7 19 9.7 18.7 8.7C18.6 8.3 18.1 8.1 17.7 8.3C17.3 8.5 17.1 9 17 9.5C17 9.8 17 10.2 17 10.5Z" 
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
};

export default ThemeToggle;
