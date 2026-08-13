import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './Components/Sidebar/Sidebar';
import { Dashboard } from './Components/Dashboard/Dashboard';
import AllBoards from './Components/Boards/AllBoards';
import { Calendar } from './Components/Calendar/Calendar';
import { Team } from './Components/Team/Team';
import { Login } from './Components/Auth/Login';
import { SignUp } from './Components/Auth/SignUp';
import { Topnavbar } from './Navbars/Topnavbar';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Main Workspace App Layout */}
      <Route
        path="/*"
        element={
          <div className="app-container flex h-screen w-screen overflow-hidden bg-[var(--bg-main)]">
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
            {sidebarOpen && (
              <div 
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity" 
                onClick={closeSidebar}
              ></div>
            )}
            <div className="main-content flex-1 flex flex-col overflow-hidden">
              <Topnavbar toggleSidebar={toggleSidebar} isSidebarOpen={sidebarOpen} />
              <div className="page-content flex-1 overflow-y-auto p-3 sm:p-5 md:p-8">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/boards" element={<AllBoards />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/team" element={<Team />} />
                </Routes>
              </div>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
