'use client';

import { signOut, useSession } from 'next-auth/react';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export function LogoutButton() {
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
      title="Sair"
    >
      <ArrowRightOnRectangleIcon className="w-5 h-5" />
      <span className="text-sm">Sair</span>
    </button>
  );
}
