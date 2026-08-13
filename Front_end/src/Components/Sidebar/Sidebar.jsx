import React from 'react';
import './Sidebar.css';
import myLogo from '../../assets/pulse_logo.png';
import { FiGrid, FiColumns, FiCalendar, FiUsers, FiMoon, FiSun, FiSettings, FiX, FiLogOut } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  const handleNavigate = (path) => {
    navigate(path);
    if (onClose) {
      onClose();
    }
  };

  const isActive = (path) => {
    if (path === '/' || path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname === path;
  };

  return (
    <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavigate('/dashboard')}>
            <img className="w-7 h-7 object-contain" src={myLogo} alt="Pulse Logo" />
            <span className="text-xl font-extrabold text-white tracking-wide">Pulse</span>
          </div>
          <button 
            className="md:hidden text-gray-400 hover:text-white p-1 rounded-md" 
            onClick={onClose} 
            aria-label="Close sidebar"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5">
          <button 
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`} 
            onClick={() => handleNavigate('/dashboard')}
          >
            <FiGrid size={18} />
            Dashboard
          </button>
          <button 
            className={`nav-link ${isActive('/boards') ? 'active' : ''}`} 
            onClick={() => handleNavigate('/boards')}
          >
            <FiColumns size={18} />
            Boards
          </button>
          <button 
            className={`nav-link ${isActive('/calendar') ? 'active' : ''}`} 
            onClick={() => handleNavigate('/calendar')}
          >
            <FiCalendar size={18} />
            Calendar
          </button>
          <button 
            className={`nav-link ${isActive('/team') ? 'active' : ''}`} 
            onClick={() => handleNavigate('/team')}
          >
            <FiUsers size={18} />
            Team
          </button>
        </nav>
      </div>

      <div className="flex flex-col gap-5 mt-auto pt-6">
        <div className="theme-toggle-box">
          <button 
            className={`theme-toggle-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            <FiMoon size={14} />
            Dark
          </button>
          <button 
            className={`theme-toggle-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={() => setTheme('light')}
          >
            <FiSun size={14} />
            Light
          </button>
        </div>

        <div className="flex items-center gap-2 px-1">
          <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=random" alt="Alex Rivera" className="w-8 h-8 rounded-full object-cover" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-white truncate">Alex Rivera</span>
            <span className="text-[10px] font-medium text-gray-400 tracking-wider">ADMIN</span>
          </div>
          <button 
            onClick={() => handleNavigate('/login')}
            className="text-gray-400 hover:text-red-400 p-1 transition-colors" 
            title="Log Out"
          >
            <FiLogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};
