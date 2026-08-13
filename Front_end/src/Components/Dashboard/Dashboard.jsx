import React from 'react';
import './Dashboard.css';
import { MyWorkload } from './Widgets/MyWorkload';
import { ProjectHealth } from './Widgets/ProjectHealth';
import { UpcomingDeadlines } from './Widgets/UpcomingDeadlines';
import { TeamActivity } from './Widgets/TeamActivity';
import { FiFilter, FiPlus } from 'react-icons/fi';

export const Dashboard = () => {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Overview</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Here's what's happening across your projects today.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#1c1d22] border border-[#2b2c32] hover:bg-[#25262c] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all">
            <FiFilter size={14} />
            Filter
          </button>
          <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-[#20dbab] hover:bg-[#1bc498] text-[#0f172a] px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md">
            <FiPlus size={16} />
            New Project
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-6">
          <MyWorkload />
          <UpcomingDeadlines />
        </div>
        <div className="flex flex-col gap-6">
          <ProjectHealth />
          <TeamActivity />
        </div>
      </div>
    </div>
  );
};
