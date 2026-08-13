import React from 'react';
import { FiBarChart2, FiMoreVertical } from 'react-icons/fi';

export const ProjectHealth = () => {
  const projects = [
    { name: "Project Alpha", status: "On Track", score: 85, color: "#20dbab" },
    { name: "Backend Revamp", status: "At Risk", score: 42, color: "#f87171" },
    { name: "Omega Corp", status: "Wrapping Up", score: 98, color: "#e2e8f0" }
  ];

  return (
    <div className="bg-[#18191d] border border-[#26272c] rounded-2xl p-5 flex flex-col gap-4 shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2.5 text-base font-bold text-white">
          <div className="w-6 h-6 rounded-md bg-[#20dbab]/15 text-[#20dbab] flex items-center justify-center">
            <FiBarChart2 size={14} />
          </div>
          Project Health
        </div>
        <button className="text-gray-400 hover:text-white p-1">
          <FiMoreVertical size={16} />
        </button>
      </div>
      
      <div className="flex flex-col gap-4">
        {projects.map((project, index) => (
          <div className="flex items-center gap-4" key={index}>
            <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
              <svg className="w-12 h-12 -rotate-90 transform" viewBox="0 0 36 36">
                <path
                  className="text-[#25262c]"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  strokeWidth="3.5"
                  strokeDasharray={`${project.score}, 100`}
                  strokeLinecap="round"
                  stroke={project.color}
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-[11px] font-bold text-white">{project.score}%</span>
            </div>
            <div className="flex flex-col">
              <h4 className="text-sm font-bold text-white">{project.name}</h4>
              <span className="text-xs font-semibold mt-0.5" style={{ color: project.color }}>{project.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
