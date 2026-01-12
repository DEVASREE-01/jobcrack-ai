import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 p-3 bg-card border border-border rounded-lg shadow-card transition-micro hover-scale hover:bg-muted group"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <Icon 
        name={isDark ? 'Sun' : 'Moon'} 
        size={20} 
        className="text-muted-foreground group-hover:text-foreground transition-micro"
      />
    </button>
  );
};

export default ThemeToggle;