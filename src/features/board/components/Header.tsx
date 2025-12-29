'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import {
  MagnifyingGlassIcon,
  BellIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { LogoutButton } from '@/features/auth/components';

export const Header: React.FC = () => {
  const { data: session } = useSession();

  return (
    <header className="h-16 bg-[#0a0a0a] border-b border-gray-800 flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar tasks..."
            className="w-full pl-10 pr-4 py-2 bg-[#1e1e1e] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors text-sm"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <BellIcon className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-purple-500 rounded-full"></span>
        </button>

        {/* Settings */}
        <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors">
          <Cog6ToothIcon className="w-5 h-5" />
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-gray-800"></div>

        {/* User Profile */}
        {session?.user && (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-white">
                {session.user.name || 'Usuário'}
              </p>
              <p className="text-xs text-gray-400">
                {session.user.email}
              </p>
            </div>
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || 'User'}
                width={40}
                height={40}
                className="rounded-full border-2 border-purple-500"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                {session.user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
          </div>
        )}

        {/* Logout */}
        <LogoutButton />
      </div>
    </header>
  );
};
