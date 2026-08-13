import React, { useState } from 'react';
import './Team.css';
import { FiSearch, FiPlus, FiMoreVertical, FiChevronDown, FiX, FiMail, FiUser } from 'react-icons/fi';

const initialTeamMembers = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Lead Designer',
    department: 'Product',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    tags: ['PRODUCT', 'DESIGN SYSTEMS'],
    status: 'Available',
    statusColor: 'text-[#20dbab] bg-[#20dbab]',
    projectsCount: 4
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'Senior Engineer',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    tags: ['ENGINEERING', 'BACKEND'],
    status: 'At Capacity',
    statusColor: 'text-orange-400 bg-orange-400',
    projectsCount: 7
  },
  {
    id: 3,
    name: 'Elena Patel',
    role: 'Product Manager',
    department: 'Product',
    avatarInitials: 'EP',
    tags: ['PRODUCT', 'STRATEGY'],
    status: 'Limited Bandwidth',
    statusColor: 'text-sky-400 bg-sky-400',
    projectsCount: 5
  },
  {
    id: 4,
    name: 'Alex Rivera',
    role: 'Full Stack Engineer',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    tags: ['ENGINEERING', 'REACT'],
    status: 'Available',
    statusColor: 'text-[#20dbab] bg-[#20dbab]',
    projectsCount: 3
  },
  {
    id: 5,
    name: 'Marcus Vance',
    role: 'DevOps Lead',
    department: 'Infrastructure',
    avatarInitials: 'MV',
    tags: ['DEVOPS', 'CLOUD'],
    status: 'At Capacity',
    statusColor: 'text-orange-400 bg-orange-400',
    projectsCount: 6
  },
  {
    id: 6,
    name: 'Lisa Thorne',
    role: 'UX Researcher',
    department: 'Product',
    avatarInitials: 'LT',
    tags: ['RESEARCH', 'ANALYTICS'],
    status: 'Available',
    statusColor: 'text-[#20dbab] bg-[#20dbab]',
    projectsCount: 2
  }
];

export const Team = () => {
  const [members, setMembers] = useState(initialTeamMembers);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Invite Form State
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Senior Engineer');
  const [inviteDept, setInviteDept] = useState('Engineering');

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesDept = departmentFilter === 'All' || m.department === departmentFilter;
    const matchesAvail = availabilityFilter === 'All' || m.status === availabilityFilter;

    return matchesSearch && matchesDept && matchesAvail;
  });

  const handleInviteMember = (e) => {
    e.preventDefault();
    if (!inviteName.trim()) return;

    const initials = inviteName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const newMember = {
      id: Date.now(),
      name: inviteName,
      role: inviteRole,
      department: inviteDept,
      avatarInitials: initials,
      tags: [inviteDept.toUpperCase(), 'NEW'],
      status: 'Available',
      statusColor: 'text-[#20dbab] bg-[#20dbab]',
      projectsCount: 1
    };

    setMembers(prev => [newMember, ...prev]);
    setInviteName('');
    setInviteEmail('');
    setIsInviteModalOpen(false);
  };

  return (
    <div className="team-page-container">
      {/* Header Title & Invite Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Team Directory</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Manage and coordinate with your internal experts.</p>
        </div>

        <button 
          onClick={() => setIsInviteModalOpen(true)}
          className="flex items-center justify-center gap-1.5 bg-[#20dbab] hover:bg-[#1bc498] text-[#0f172a] px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md self-start sm:self-auto"
        >
          <FiPlus size={16} />
          Invite Member
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search Box */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={15} />
          <input 
            type="text"
            placeholder="Search by name, role, or skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#16171a] border border-[#25262c] text-xs text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#20dbab] transition-all"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-3">
          {/* Department Filter */}
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="appearance-none bg-[#16171a] border border-[#25262c] text-xs font-medium text-gray-300 rounded-xl pl-3.5 pr-8 py-2.5 cursor-pointer focus:outline-none focus:border-[#20dbab]"
            >
              <option value="All">Department: All</option>
              <option value="Product">Product</option>
              <option value="Engineering">Engineering</option>
              <option value="Infrastructure">Infrastructure</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>

          {/* Availability Filter */}
          <div className="relative">
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="appearance-none bg-[#16171a] border border-[#25262c] text-xs font-medium text-gray-300 rounded-xl pl-3.5 pr-8 py-2.5 cursor-pointer focus:outline-none focus:border-[#20dbab]"
            >
              <option value="All">Availability: All</option>
              <option value="Available">Available</option>
              <option value="At Capacity">At Capacity</option>
              <option value="Limited Bandwidth">Limited Bandwidth</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>
      </div>

      {/* Team Cards Grid */}
      <div className="team-grid">
        {filteredMembers.map(member => (
          <div key={member.id} className="team-card">
            {/* Card Header: Avatar, Info, Action */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                {member.avatar ? (
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-[#2c2d36]"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-[#1e2028] border border-[#2c2d36] flex items-center justify-center text-sm font-bold text-sky-400 tracking-wider">
                    {member.avatarInitials}
                  </div>
                )}
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-white leading-snug">{member.name}</h3>
                  <span className="text-xs font-medium text-gray-400">{member.role}</span>
                </div>
              </div>

              <button className="text-gray-500 hover:text-white p-1 rounded" aria-label="Member Options">
                <FiMoreVertical size={16} />
              </button>
            </div>

            {/* Skill / Tag Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {member.tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="bg-[#20222a] border border-[#2b2d38] text-[10px] font-bold text-gray-300 px-2.5 py-1 rounded-md tracking-wider uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer: Availability status & Project count */}
            <div className="flex items-center justify-between pt-3 border-t border-[#222329] text-xs">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${member.statusColor.split(' ')[1]}`}></span>
                <span className={`font-semibold ${member.statusColor.split(' ')[0]}`}>{member.status}</span>
              </div>

              <span className="font-semibold text-gray-400">{member.projectsCount} Projects</span>
            </div>
          </div>
        ))}
      </div>

      {/* Invite Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#18191d] border border-[#2b2c34] rounded-2xl w-full max-w-md p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#27282e] pb-3">
              <h3 className="text-lg font-bold text-white">Invite Team Member</h3>
              <button onClick={() => setIsInviteModalOpen(false)} className="text-gray-400 hover:text-white p-1">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleInviteMember} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Alex Johnson"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Email Address</label>
                <input 
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Role</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Frontend Engineer"
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Department</label>
                  <select 
                    value={inviteDept}
                    onChange={(e) => setInviteDept(e.target.value)}
                    className="w-full bg-[#121316] border border-[#27282e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#20dbab]"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Infrastructure">Infrastructure</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-white bg-[#222329]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold text-[#0f172a] bg-[#20dbab] hover:bg-[#1bc498]"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
