import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext'; // Import Provider
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Performance from './pages/Performance';
import Tasks from './pages/Tasks';
import UploadSchedule from './pages/UploadSchedule'; // Import New Page
import Chat from './pages/Chat';

const App = () => {
  return (
    <AppProvider>
      <Router>
        <div className="flex min-h-screen bg-white dark:bg-dark transition-colors duration-300 font-sans selection:bg-primary selection:text-white">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/upload" element={<UploadSchedule />} /> {/* NEW ROUTE */}
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/chat" element={<Chat />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;