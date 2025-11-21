import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 1. Theme Management
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // 2. Global State for Habits, Tasks, etc.
  const [habits, setHabits] = useState([
    { id: 1, name: 'Drink 3L Water', streak: 5, completed: false },
    { id: 2, name: 'Read 20 Pages', streak: 12, completed: true },
    { id: 3, name: 'No Social Media', streak: 2, completed: false },
  ]);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, habits, setHabits }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);