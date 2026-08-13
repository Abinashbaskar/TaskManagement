import React, { useState } from 'react';
import CalendarComponent from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './Calendar.css';
import { FiPlus, FiX } from 'react-icons/fi';

const initialEvents = [
  { id: 1, year: 2023, month: 9, day: 5, title: 'Sprint ...', type: 'blue' },
  { id: 2, year: 2023, month: 9, day: 7, title: 'Q4 Roadmap Draft', type: 'blue' },
  { id: 3, year: 2023, month: 9, day: 14, title: 'Beta Release V2.4', type: 'red' },
  { id: 4, year: 2023, month: 9, day: 15, title: 'User T...', type: 'teal' },
  { id: 5, year: 2023, month: 9, day: 22, title: 'Marketing Campaign Launch', type: 'lavender' },
  { id: 6, year: 2023, month: 9, day: 28, title: 'Team Offsite', type: 'dark-gray' }
];

const unscheduledTasks = [
  { id: 1, title: 'Design System Revamp', subtitle: 'UI/UX Team • Est. 3d' },
  { id: 2, title: 'API Endpoint Migration', subtitle: 'Backend • Est. 5d' },
  { id: 3, title: 'Client Q3 Review Deck', subtitle: 'Management • Est. 1d' },
  { id: 4, title: 'Security Audit', subtitle: 'DevOps • Est. 2d' }
];

export const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date(2023, 9, 15)); // Oct 15, 2023
  const [viewMode, setViewMode] = useState('Month'); // 'Month' or 'Week'
  const [events, setEvents] = useState(initialEvents);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [eventTitle, setEventTitle] = useState('');
  const [eventType, setEventType] = useState('blue');

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;

    const newEvt = {
      id: Date.now(),
      year: selectedDate.getFullYear(),
      month: selectedDate.getMonth(),
      day: selectedDate.getDate(),
      title: eventTitle,
      type: eventType
    };

    setEvents(prev => [...prev, newEvt]);
    setEventTitle('');
    setIsModalOpen(false);
  };

  const renderTileContent = ({ date, view }) => {
    if (view === 'month') {
      const year = date.getFullYear();
      const month = date.getMonth();
      const day = date.getDate();

      const dayEvents = events.filter(e => e.year === year && e.month === month && e.day === day);

      if (dayEvents.length > 0) {
        return (
          <div className="flex flex-col gap-1 mt-1.5 w-full overflow-hidden">
            {dayEvents.map(evt => (
              <div key={evt.id} className={`event-chip ${evt.type}`} title={evt.title}>
                {evt.title}
              </div>
            ))}
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div className="calendar-page-container">
      <div className="calendar-layout">
        
        {/* Main Calendar Card */}
        <div className="calendar-main-card">
          {/* Top Bar Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div className="flex items-center gap-3">
              <span className="text-xl font-extrabold text-white">Calendar Schedule</span>
            </div>

            <div className="flex items-center gap-3">
              {/* Month / Week View Selector */}
              <div className="flex bg-[#1c1d22] border border-[#27282e] rounded-lg p-0.5 text-xs font-semibold">
                {['Month', 'Week'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1.5 rounded-md transition-all ${viewMode === mode ? 'bg-[#20dbab] text-[#0f172a] font-bold' : 'text-gray-400 hover:text-white'}`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Add New Task */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-1.5 bg-[#20dbab] hover:bg-[#1bc498] text-[#0f172a] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md"
              >
                <FiPlus size={16} />
                New Task
              </button>
            </div>
          </div>

          {/* Real Calendar Package Component */}
          <CalendarComponent
            onChange={setSelectedDate}
            value={selectedDate}
            tileContent={renderTileContent}
            className="custom-react-calendar"
            next2Label={null}
            prev2Label={null}
          />
        </div>

        {/* Right Side Panel */}
        <div className="flex flex-col gap-6">
          
          {/* Overview Section with Donut Progress Chart */}
          <div className="side-panel-card">
            <h2 className="text-base font-bold text-white tracking-wide">Overview</h2>

            <div className="donut-chart-container my-2">
              <svg width="140" height="140" className="donut-chart-svg">
                <circle cx="70" cy="70" r="60" className="donut-circle-bg" />
                <circle cx="70" cy="70" r="60" className="donut-circle-val" />
              </svg>
              <div className="donut-center-text">72%</div>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#20dbab]"></span>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-600"></span>
                <span>Pending</span>
              </div>
            </div>
          </div>

          {/* Unscheduled Section */}
          <div className="side-panel-card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white tracking-wide">Unscheduled</h2>
              <span className="bg-[#24252a] text-gray-400 text-xs font-semibold px-2 py-0.5 rounded-full">
                5
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {unscheduledTasks.map(item => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-3 rounded-xl bg-[#1c1d22] border border-[#27282e] hover:border-gray-600 transition-all cursor-pointer"
                >
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-white">{item.title}</span>
                    <span className="text-[10px] text-gray-400 mt-0.5">{item.subtitle}</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-red-400"></span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* New Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#18191d] border border-[#2b2c34] rounded-2xl w-full max-w-md p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#27282e] pb-3">
              <h3 className="text-lg font-bold text-white">
                Add Task for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white p-1">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Task Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Client Demo & Feedback"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Tag Color</label>
                <select 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                >
                  <option value="blue">Blue</option>
                  <option value="red">Red</option>
                  <option value="teal">Teal</option>
                  <option value="lavender">Lavender</option>
                  <option value="dark-gray">Dark Gray</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-white bg-[#222329]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold text-[#0f172a] bg-[#20dbab] hover:bg-[#1bc498]"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
