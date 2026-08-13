import React from 'react';
import { FiUsers, FiPaperclip } from 'react-icons/fi';

export const TeamActivity = () => {
  const activities = [
    {
      name: "David Kim",
      avatar: "https://ui-avatars.com/api/?name=David+Kim&background=3b82f6&color=fff",
      action: "commented on",
      target: "API V2 L...",
      time: "10m ago",
      content: "\"I've pushed the latest rate-limiting fixes to the staging branch. Looks stable so far.\""
    },
    {
      name: "Sarah Jenkins",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=20dbab&color=fff",
      action: "uploaded",
      target: "Q3_Asset...",
      time: "1h ago",
      isFile: true,
      fileSize: "14.2 MB"
    },
    {
      name: "Elena Rodriguez",
      avatar: "https://ui-avatars.com/api/?name=Elena+Rodriguez&background=ec4899&color=fff",
      action: "completed task",
      target: "Def...",
      time: "3h ago",
      isTask: true
    }
  ];

  return (
    <div className="bg-[#18191d] border border-[#26272c] rounded-2xl p-5 flex flex-col gap-4 shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2.5 text-base font-bold text-white">
          <div className="w-6 h-6 rounded-md bg-[#20dbab]/15 text-[#20dbab] flex items-center justify-center">
            <FiUsers size={14} />
          </div>
          Team Activity
        </div>
        <a href="#" className="text-xs font-semibold text-gray-400 hover:text-white">
          View Report
        </a>
      </div>
      
      <div className="flex flex-col gap-4">
        {activities.map((item, index) => (
          <div className="flex gap-3 items-start" key={index}>
            <div className="w-8 h-8 shrink-0">
              {item.isFile ? (
                <div className="w-8 h-8 rounded-lg bg-[#20dbab] text-black flex items-center justify-center font-bold">
                  <FiPaperclip size={14} />
                </div>
              ) : (
                <img src={item.avatar} alt={item.name} className="w-8 h-8 rounded-full object-cover" />
              )}
            </div>
            <div className="flex-1 flex flex-col gap-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-gray-300 truncate">
                  <strong className="text-white font-bold">{item.name}</strong> {item.action} <strong className="text-white font-bold">{item.target}</strong>
                </span>
                <span className="text-[11px] text-gray-500 shrink-0">{item.time}</span>
              </div>
              
              {item.content && (
                <div className="bg-[#121316] border border-[#222328] rounded-xl p-3 text-xs text-gray-300 italic">
                  {item.content}
                </div>
              )}
              
              {item.isFile && (
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-gray-400">{item.fileSize}</span>
                  <button className="bg-[#24252b] border border-[#2c2d34] hover:bg-[#2c2d34] text-white px-3 py-1 rounded-md text-xs font-medium transition-colors">
                    Download
                  </button>
                </div>
              )}
              
              {item.isTask && (
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-blue-600"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#20dbab]"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#27282e]"></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
