import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, CheckCircle, TrendingUp, Lightbulb, LogOut, MessageSquare, Upload, Moon, Sun } from 'lucide-react';
import { useAppContext } from '../context/AppContext'; // Import Context

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useAppContext(); // Use Global State

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckCircle },
    { name: 'Scan Schedule', path: '/upload', icon: Upload }, // NEW LINK
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'AI Tutor', path: '/chat', icon: MessageSquare },
    { name: 'Performance', path: '/performance', icon: TrendingUp },
  ];

  return (
    <nav className="fixed top-0 left-0 h-screen w-64 bg-card/90 backdrop-blur-md border-r border-white/10 flex flex-col p-6 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-sm">AI</div>
        StudentOpt
      </div>

      {/* Links */}
      <div className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Icon size={20} />
              {link.name}
            </Link>
          )
        })}
      </div>

      {/* Footer Actions */}
      <div className="pt-6 border-t border-white/10 space-y-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="flex items-center justify-between w-full px-4 py-2 rounded-lg bg-dark/50 text-gray-300 hover:text-white border border-white/5"
        >
          <span className="text-sm">Theme</span>
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} className="text-yellow-400" />}
        </button>

        <button className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors px-2">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;