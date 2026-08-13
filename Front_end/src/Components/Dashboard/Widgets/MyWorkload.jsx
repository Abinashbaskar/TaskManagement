import React from 'react';
import { FiAlertCircle, FiFolder, FiCode, FiGlobe, FiClock } from 'react-icons/fi';

export const MyWorkload = () => {
  const tasks = [
    {
      title: "Finalize Q3 Marketing Strategy...",
      project: "Project Alpha",
      icon: <FiFolder size={12} />,
      time: "Today, 2:00 PM",
      status: "urgent",
      avatars: ["https://ui-avatars.com/api/?name=Alex+Rivera&background=6366f1&color=fff", "https://ui-avatars.com/api/?name=Jane+Doe&background=3b82f6&color=fff"]
    },
    {
      title: "Review API Integration Specs",
      project: "Backend Revamp",
      icon: <FiCode size={12} />,
      time: "Tomorrow",
      status: "normal",
      avatars: ["https://ui-avatars.com/api/?name=Sam+Smith&background=64748b&color=fff"]
    },
    {
      title: "Client Feedback Sync",
      project: "Omega Corp",
      icon: <FiGlobe size={12} />,
      time: "Wed, 10:00 AM",
      status: "normal",
      avatars: []
    }
  ];

  return (
    <div className="bg-[#18191d] border border-[#26272c] rounded-2xl p-5 flex flex-col gap-4 shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2.5 text-base font-bold text-white">
          <div className="w-6 h-6 rounded-md bg-[#20dbab]/15 text-[#20dbab] flex items-center justify-center">
            <FiAlertCircle size={14} />
          </div>
          My Workload
        </div>
        <a href="#" className="text-xs font-semibold text-[#38bdf8] hover:underline">
          View All Tasks
        </a>
      </div>
      
      <div className="flex flex-col gap-3">
        {tasks.map((task, index) => (
          <div className="bg-[#121316] border border-[#222328] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#20dbab]/30 transition-all" key={index}>
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${task.status === 'urgent' ? 'bg-red-400' : 'bg-[#20dbab]'}`}></span>
              <div className="flex flex-col min-w-0">
                <h4 className="text-sm font-bold text-white truncate">{task.title}</h4>
                <span className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                  {task.icon}
                  {task.project}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t border-white/5 sm:border-t-0">
              <span className="flex items-center gap-1.5 text-xs text-[#20dbab] font-medium">
                <FiClock size={12} />
                {task.time}
              </span>
              {task.avatars.length > 0 && (
                <div className="flex -space-x-2 overflow-hidden">
                  {task.avatars.map((avatar, i) => (
                    <img src={avatar} alt="avatar" key={i} className="inline-block w-5 h-5 rounded-full ring-2 ring-[#121316]" />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
