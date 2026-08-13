import React from 'react';
import { FiActivity } from 'react-icons/fi';

export const UpcomingDeadlines = () => {
  const deadlines = [
    {
      dateLabel: "Today",
      isToday: true,
      title: "Q3 Deck Finalization",
      desc: "Submit final slides for review by..."
    },
    {
      dateLabel: "Oct 15",
      isToday: false,
      title: "API V2 Launch",
      desc: "Deploy the new backend infrastructure..."
    },
    {
      dateLabel: "Oct 18",
      isToday: false,
      title: "Client Handoff: Omega",
      desc: "Deliver final assets and documentation..."
    }
  ];

  return (
    <div className="bg-[#18191d] border border-[#26272c] rounded-2xl p-5 flex flex-col gap-4 shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2.5 text-base font-bold text-white">
          <div className="w-6 h-6 rounded-md bg-[#20dbab]/15 text-[#20dbab] flex items-center justify-center">
            <FiActivity size={14} />
          </div>
          Upcoming Deadlines
        </div>
      </div>
      
      <div className="flex flex-col">
        {deadlines.map((item, index) => (
          <div className="flex gap-4" key={index}>
            <div className="flex flex-col items-center">
              <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${item.isToday ? 'bg-[#20dbab]' : 'bg-gray-600'}`}></div>
              {index < deadlines.length - 1 && <div className="w-0.5 flex-1 bg-[#27282e] my-1 min-h-[50px]"></div>}
            </div>
            <div className="flex-1 pb-4">
              <div className={`text-xs font-semibold mb-1.5 ${item.isToday ? 'text-[#20dbab]' : 'text-gray-400'}`}>{item.dateLabel}</div>
              <div className="bg-[#121316] border border-[#222328] rounded-xl p-3.5 flex flex-col gap-1">
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
