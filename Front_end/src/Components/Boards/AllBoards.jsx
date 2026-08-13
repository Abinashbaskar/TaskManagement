import React, { useState } from 'react';
import './AllBoards.css';
import { 
  FiFilter, 
  FiPlus, 
  FiSearch, 
  FiMoreHorizontal, 
  FiCalendar, 
  FiCheckCircle, 
  FiAlertTriangle, 
  FiPaperclip, 
  FiCheckSquare, 
  FiX, 
  FiUserPlus,
  FiEdit2,
  FiTrash2
} from 'react-icons/fi';

const initialTasks = [
  {
    id: 'T-102',
    column: 'todo',
    category: 'HIGH PRIORITY',
    categoryType: 'high-priority',
    title: 'Implement new authentication flow using OAuth2',
    description: 'We need to transition our current login system to support SSO via Google and...',
    date: 'Oct 12',
    assignee: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
    }
  },
  {
    id: 'T-115',
    column: 'todo',
    category: 'DESIGN',
    categoryType: 'design',
    title: 'Create wireframes for user profile dashboard',
    checklist: { done: 0, total: 4 },
    attachments: 2,
    date: 'Oct 15',
    assignee: null
  },
  {
    id: 'T-098',
    column: 'in-progress',
    category: 'BACKEND',
    categoryType: 'backend',
    title: 'Optimize database queries for reporting dashboard',
    progress: 85,
    dueAlert: 'Due Today',
    assignee: {
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80'
    }
  },
  {
    id: 'T-087',
    column: 'review',
    category: 'DESIGN',
    categoryType: 'design',
    title: 'Update typography tokens in Figma library',
    statusBadge: 'Approved',
    completedDate: 'Completed Oct 10'
  }
];

const columnsConfig = [
  { id: 'todo', title: 'To Do', colorDot: 'bg-white' },
  { id: 'in-progress', title: 'In Progress', colorDot: 'bg-teal-400' },
  { id: 'review', title: 'Review', colorDot: 'bg-indigo-400' }
];

const AllBoards = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [activeMenuCardId, setActiveMenuCardId] = useState(null);

  // New task form state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('DESIGN');
  const [newTaskColumn, setNewTaskColumn] = useState('todo');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          task.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterCategory === 'ALL' || task.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const getBadgeClass = (categoryType) => {
    switch (categoryType) {
      case 'high-priority':
        return 'badge-high-priority';
      case 'design':
        return 'badge-design';
      case 'backend':
        return 'badge-backend';
      default:
        return 'bg-gray-800 text-gray-300';
    }
  };

  const handleAddNewTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    let catType = 'design';
    if (newTaskCategory === 'HIGH PRIORITY') catType = 'high-priority';
    if (newTaskCategory === 'BACKEND') catType = 'backend';

    const newId = `T-${Math.floor(100 + Math.random() * 900)}`;

    const newTaskObj = {
      id: newId,
      column: newTaskColumn,
      category: newTaskCategory,
      categoryType: catType,
      title: newTaskTitle,
      description: newTaskDesc,
      date: 'Oct 20',
      assignee: {
        name: 'Alex Rivera',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
      }
    };

    setTasks(prev => [newTaskObj, ...prev]);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setIsNewTaskModalOpen(false);
  };

  const handleMoveTask = (taskId, targetColumn) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, column: targetColumn } : t));
    setActiveMenuCardId(null);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setActiveMenuCardId(null);
  };

  return (
    <div className="boards-container">
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-4 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Product Roadmap Q3</h1>
          
          {/* Filter button */}
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 bg-[#1c1d22] border border-[#27282e] hover:bg-[#25262c] text-xs font-semibold text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
            >
              <FiFilter size={14} />
              Filter
            </button>

            {/* Filter Dropdown */}
            {isFilterOpen && (
              <div className="absolute left-0 mt-2 w-44 bg-[#1c1d22] border border-[#2b2c34] rounded-xl shadow-xl z-30 p-1.5">
                <div className="text-[10px] font-bold text-gray-400 px-2 py-1 tracking-wider uppercase">Category</div>
                {['ALL', 'HIGH PRIORITY', 'DESIGN', 'BACKEND'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setFilterCategory(cat); setIsFilterOpen(false); }}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${filterCategory === cat ? 'bg-[#20dbab] text-[#0f172a] font-bold' : 'text-gray-300 hover:bg-[#272830]'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Avatars Stack */}
          <div className="flex items-center -space-x-2 overflow-hidden">
            <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#121316] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar 1" />
            <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#121316] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Avatar 2" />
            <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#121316] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Avatar 3" />
            <div className="flex items-center justify-center h-7 w-7 rounded-full ring-2 ring-[#121316] bg-[#272830] text-[10px] font-semibold text-gray-300">
              +3
            </div>
          </div>
        </div>

        {/* Right Search and New Task */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-initial">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="bg-[#1c1d22] border border-[#27282e] text-xs text-white placeholder-gray-500 rounded-lg pl-9 pr-3 py-2 w-full lg:w-56 focus:outline-none focus:border-[#20dbab] transition-all"
            />
          </div>

          <button 
            onClick={() => setIsNewTaskModalOpen(true)}
            className="flex items-center justify-center gap-1.5 bg-[#20dbab] hover:bg-[#1bc498] text-[#0f172a] px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md shrink-0"
          >
            <FiPlus size={16} />
            New Task
          </button>
        </div>
      </div>

      {/* Kanban Grid */}
      <div className="kanban-board-grid">
        {columnsConfig.map(col => {
          const colTasks = filteredTasks.filter(t => t.column === col.id);

          return (
            <div key={col.id} className="kanban-column">
              {/* Column Header */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${col.colorDot}`}></span>
                  <h2 className="text-sm font-bold text-white tracking-wide">{col.title}</h2>
                  <span className="bg-[#24252a] text-gray-400 text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {colTasks.length}
                  </span>
                </div>
                <button className="text-gray-500 hover:text-white p-1 rounded transition-colors" aria-label="Column Options">
                  <FiMoreHorizontal size={18} />
                </button>
              </div>

              {/* Cards List */}
              <div className="flex flex-col gap-3 min-h-[150px]">
                {colTasks.map(task => (
                  <div key={task.id} className="kanban-card">
                    {/* Card Top Pill & ID */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wide ${getBadgeClass(task.categoryType)}`}>
                        {task.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-medium text-gray-400">{task.id}</span>
                        <div className="relative">
                          <button 
                            onClick={() => setActiveMenuCardId(activeMenuCardId === task.id ? null : task.id)}
                            className="text-gray-500 hover:text-white p-0.5 rounded"
                          >
                            <FiMoreHorizontal size={14} />
                          </button>

                          {activeMenuCardId === task.id && (
                            <div className="absolute right-0 top-6 w-36 bg-[#1c1d22] border border-[#2b2c34] rounded-xl shadow-xl z-20 p-1">
                              <div className="text-[10px] font-bold text-gray-500 px-2 py-1 uppercase">Move To</div>
                              {columnsConfig.filter(c => c.id !== task.column).map(c => (
                                <button
                                  key={c.id}
                                  onClick={() => handleMoveTask(task.id, c.id)}
                                  className="w-full text-left text-xs px-2 py-1 rounded text-gray-300 hover:bg-[#272830]"
                                >
                                  {c.title}
                                </button>
                              ))}
                              <hr className="my-1 border-[#272830]" />
                              <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="w-full text-left text-xs px-2 py-1 rounded text-red-400 hover:bg-red-500/10 flex items-center gap-1.5"
                              >
                                <FiTrash2 size={12} /> Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-sm font-semibold text-white leading-snug">
                      {task.title}
                    </h3>

                    {/* Description if present */}
                    {task.description && (
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                        {task.description}
                      </p>
                    )}

                    {/* Checklist & Attachments icons */}
                    {(task.checklist || task.attachments) && (
                      <div className="flex items-center gap-4 text-gray-400 text-xs mt-0.5">
                        {task.checklist && (
                          <div className="flex items-center gap-1">
                            <FiCheckSquare size={13} className="text-gray-400" />
                            <span>{task.checklist.done}/{task.checklist.total}</span>
                          </div>
                        )}
                        {task.attachments && (
                          <div className="flex items-center gap-1">
                            <FiPaperclip size={13} className="text-gray-400" />
                            <span>{task.attachments}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Progress Bar if present */}
                    {task.progress !== undefined && (
                      <div className="flex flex-col gap-1.5 mt-1">
                        <div className="flex justify-between items-center text-[10px] font-semibold">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-gray-300">{task.progress}%</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${task.progress}%` }}></div>
                        </div>
                      </div>
                    )}

                    {/* Due alert if present */}
                    {task.dueAlert && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400 font-semibold mt-1">
                        <FiAlertTriangle size={13} />
                        <span>{task.dueAlert}</span>
                      </div>
                    )}

                    {/* Status badge if present (e.g. Approved) */}
                    {task.statusBadge && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md w-fit">
                        <FiCheckCircle size={13} />
                        <span>{task.statusBadge}</span>
                      </div>
                    )}

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#24252b] mt-1 text-xs text-gray-400">
                      {task.date && (
                        <div className="flex items-center gap-1.5">
                          <FiCalendar size={13} />
                          <span>{task.date}</span>
                        </div>
                      )}
                      {task.completedDate && (
                        <span className="text-gray-400 text-xs">{task.completedDate}</span>
                      )}

                      {/* Assignee Avatar */}
                      <div className="ml-auto">
                        {task.assignee ? (
                          <img 
                            src={task.assignee.avatar} 
                            alt={task.assignee.name}
                            title={task.assignee.name}
                            className="w-6 h-6 rounded-full object-cover ring-1 ring-[#27282e]" 
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#272830] flex items-center justify-center text-gray-400" title="Unassigned">
                            <FiUserPlus size={12} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Add Task Button */}
      <div className="flex justify-center pt-4">
        <button 
          onClick={() => setIsNewTaskModalOpen(true)}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors py-2 px-4 rounded-lg border border-[#27282e] hover:border-gray-500 bg-[#16171a]"
        >
          <FiPlus size={15} />
          Add Task
        </button>
      </div>

      {/* Modal for Creating New Task */}
      {isNewTaskModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#18191d] border border-[#2b2c34] rounded-2xl w-full max-w-md p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#27282e] pb-3">
              <h3 className="text-lg font-bold text-white">Create New Task</h3>
              <button 
                onClick={() => setIsNewTaskModalOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleAddNewTask} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Task Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Design homepage hero component"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Description (Optional)</label>
                <textarea 
                  rows={3}
                  placeholder="Add details about this task..."
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Category</label>
                  <select 
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value)}
                    className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                  >
                    <option value="HIGH PRIORITY">HIGH PRIORITY</option>
                    <option value="DESIGN">DESIGN</option>
                    <option value="BACKEND">BACKEND</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Column</label>
                  <select 
                    value={newTaskColumn}
                    onChange={(e) => setNewTaskColumn(e.target.value)}
                    className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">Review</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-white bg-[#222329]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold text-[#0f172a] bg-[#20dbab] hover:bg-[#1bc498]"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllBoards;