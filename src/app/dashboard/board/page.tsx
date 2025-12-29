'use client';

import { Sidebar, Header, Column } from '@/features/board/components';
import { getColumnsByStatus } from '@/features/board/data/mockTasks';

export default function BoardPage() {
  const columns = getColumnsByStatus();

  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Board */}
        <main className="flex-1 overflow-x-auto overflow-y-hidden">
          <div className="h-full p-6">
            <div className="flex gap-6 h-full">
              {columns.map((column) => (
                <Column key={column.id} column={column} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
