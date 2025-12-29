'use client';

import React, { useState } from 'react';
import { 
  HomeIcon,
  Squares2X2Icon,
  UserGroupIcon,
  CalendarIcon,
  ClipboardDocumentListIcon,
  ChatBubbleLeftRightIcon,
  BellIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';
import { LogoutButton } from '@/features/auth/components';

export const Sidebar: React.FC = () => {
  const [projectsExpanded, setProjectsExpanded] = useState(true);
  const [tasksExpanded, setTasksExpanded] = useState(true);

  return (
    <aside className="w-64 bg-[#0a0a0a] border-r border-gray-800 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"></div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {/* Home */}
        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <HomeIcon className="w-5 h-5" />
          <span className="text-sm">Home</span>
        </button>

        {/* Team */}
        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <UserGroupIcon className="w-5 h-5" />
          <span className="text-sm">Team</span>
          <ChevronRightIcon className="w-4 h-4 ml-auto" />
        </button>

        {/* Projects Section */}
        <div className="pt-4">
          <button 
            onClick={() => setProjectsExpanded(!projectsExpanded)}
            className="w-full flex items-center gap-3 px-3 py-2 text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
          >
            <Squares2X2Icon className="w-5 h-5" />
            <span className="text-sm font-medium">Projects</span>
            {projectsExpanded ? (
              <ChevronDownIcon className="w-4 h-4 ml-auto" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 ml-auto" />
            )}
          </button>

          {projectsExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                All projects (3)
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                Design system
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                User flow
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                Ux research
              </button>
            </div>
          )}
        </div>

        {/* Tasks Section */}
        <div className="pt-2">
          <button 
            onClick={() => setTasksExpanded(!tasksExpanded)}
            className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
          >
            <ClipboardDocumentListIcon className="w-5 h-5" />
            <span className="text-sm">Tasks</span>
            {tasksExpanded ? (
              <ChevronDownIcon className="w-4 h-4 ml-auto" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 ml-auto" />
            )}
          </button>

          {tasksExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                All tasks (11)
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                To do (4)
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                In progress (4)
              </button>
              <button className="w-full text-left px-3 py-1.5 text-gray-400 hover:text-white text-sm transition-colors">
                Done (3)
              </button>
            </div>
          )}
        </div>

        {/* Reminders */}
        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <BellIcon className="w-5 h-5" />
          <span className="text-sm">Reminders</span>
          <ChevronRightIcon className="w-4 h-4 ml-auto" />
        </button>

        {/* Messengers */}
        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <ChatBubbleLeftRightIcon className="w-5 h-5" />
          <span className="text-sm">Messengers</span>
          <ChevronRightIcon className="w-4 h-4 ml-auto" />
        </button>
      </nav>

      {/* Logout Button */}
      <div className="px-4 pb-2">
        <LogoutButton />
      </div>

      {/* Theme Toggle */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center justify-center gap-2 bg-[#1e1e1e] rounded-lg p-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-gray-400 hover:text-white rounded transition-colors">
            <SunIcon className="w-4 h-4" />
            <span className="text-sm">Light</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-700 text-white rounded transition-colors">
            <MoonIcon className="w-4 h-4" />
            <span className="text-sm">Dark</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
