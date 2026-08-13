import React from "react";
import "./Topnavbar.css";
import { FiSearch, FiBell, FiMenu, FiX } from "react-icons/fi";

export const Topnavbar = ({ toggleSidebar, isSidebarOpen }) => {
    return (
        <header className="top-navbar-container">
            <div className="flex items-center gap-3">
                <button 
                    className="md:hidden text-gray-400 hover:text-white p-1 rounded-md" 
                    onClick={toggleSidebar}
                    aria-label="Toggle Navigation Menu"
                >
                    {isSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                </button>
                <div className="w-1 h-4 bg-[#20dbab] rounded-sm"></div>
                <span className="text-sm font-semibold text-white tracking-wide">Workspace</span>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="relative flex items-center">
                    <FiSearch className="absolute left-3 text-gray-400 pointer-events-none" size={14} />
                    <input 
                        type="text" 
                        className="bg-[#1c1d22] border border-[#27282e] rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-500 w-36 sm:w-52 focus:w-60 focus:outline-none focus:border-[#20dbab] transition-all duration-200" 
                        placeholder="Quick search..." 
                    />
                </div>
                
                <button className="relative text-gray-400 hover:text-white p-1.5 transition-colors" aria-label="Notifications">
                    <FiBell size={18} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full ring-2 ring-[#121316]"></span>
                </button>
            </div>
        </header>
    );
}