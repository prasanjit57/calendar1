import React, { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const App = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('calendar-theme') || 'light';
    setTheme(savedTheme);
    document.body.className = savedTheme === 'dark' ? 'theme-dark' : '';
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.className = newTheme === 'dark' ? 'theme-dark' : '';
    localStorage.setItem('calendar-theme', newTheme);
  };

  return (
    <div className="app">
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <Calendar />
    </div>
  );
};

export default App;
