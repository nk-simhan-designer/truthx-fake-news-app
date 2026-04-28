import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  Bookmark, 
  User, 
  Settings, 
  ShieldCheck, 
  LayoutDashboard,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Explore', path: '/explore' },
  { icon: ShieldCheck, label: 'Truth Detector', path: '/detector' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Mail, label: 'Messages', path: '/messages' },
  { icon: Bookmark, label: 'Bookmarks', path: '/bookmarks' },
  { icon: User, label: 'Profile', path: '/profile/alextruth' },
  { icon: LayoutDashboard, label: 'Admin', path: '/admin' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col h-full py-2 px-2 xl:px-4 w-full">
      {/* Logo */}
      <Link to="/" className="p-3 w-fit hover:bg-[#1D1F23]/50 rounded-xl transition-colors">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
          <div className="w-6 h-6 bg-black flex items-center justify-center text-white font-black text-lg leading-none">X</div>
        </div>
      </Link>

      {/* Nav Items */}
      <nav className="mt-4 flex-grow space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-4 p-3 rounded-full transition-colors w-fit xl:w-full group",
                isActive ? "bg-[#1D1F23] font-bold text-white shadow-sm" : "text-[#71767B] font-medium hover:bg-[#1D1F23]/40 hover:text-white"
              )}
            >
              <item.icon className={cn("w-6 h-6 transition-transform group-hover:scale-105", isActive && "stroke-[2.5px]")} />
              <span className="text-[1.15rem] hidden xl:block">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Post Button */}
      <Button className="w-fit xl:w-full rounded-full h-14 text-lg font-black mt-4 shadow-xl shadow-[#1D9BF0]/20 bg-[#1D9BF0] hover:bg-[#1a8cd8] text-white text-glow transition-all active:scale-95 uppercase tracking-widest leading-none">
        <span className="xl:hidden">+</span>
        <span className="hidden xl:block">SYNC POST</span>
      </Button>

      {/* User Profile */}
      <div className="mt-auto mb-4 group flex items-center gap-3 p-3 rounded-full hover:bg-[#1D1F23]/40 transition-all cursor-pointer w-fit xl:w-full border border-transparent hover:border-[#2F3336]">
        <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-white/10" />
        <div className="hidden xl:block flex-grow overflow-hidden">
          <p className="font-black text-sm leading-tight text-white truncate">{user?.name}</p>
          <p className="text-[#71767B] font-bold text-xs leading-tight truncate uppercase tracking-tighter">@{user?.username}</p>
        </div>
        <MoreHorizontal className="hidden xl:block w-5 h-5 ml-auto text-[#71767B]" />
      </div>
    </div>
  );
}
