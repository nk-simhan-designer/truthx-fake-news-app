import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';

export default function Layout() {
  return (
    <div className="flex justify-center min-h-screen max-w-7xl mx-auto xl:px-4 bg-[#0A0B0D]">
      {/* Sidebar - Persistent left column */}
      <header className="hidden sm:flex flex-col items-end w-20 xl:w-[240px] sticky top-0 h-screen overflow-y-auto border-r border-[#2F3336]">
        <Sidebar />
      </header>

      {/* Main Feed - Center column */}
      <main className="flex-grow max-w-[600px] border-r border-[#2F3336] min-h-screen">
        <Outlet />
      </main>

      {/* Right Content - Trends, etc */}
      <aside className="hidden lg:block w-[320px] sticky top-0 h-screen overflow-y-auto ml-2">
        <RightSidebar />
      </aside>
    </div>
  );
}
