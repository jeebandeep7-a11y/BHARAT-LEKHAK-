
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, PenTool, User, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  const navItems = [
    { icon: <Home size={22} />, label: 'Home', path: '/' },
    { icon: <Search size={22} />, label: 'Search', path: '/search' },
    { icon: <PenTool size={22} />, label: 'Write', path: '/write' },
    { icon: <Bell size={22} />, label: 'Alerts', path: '/notifications' },
    { icon: <User size={22} />, label: 'Profile', path: '/profile' },
  ];

  if (!user) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pb-20 max-w-lg mx-auto border-x border-slate-200 shadow-xl relative">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold font-serif">
          <span className="text-orange-500">B</span>H.
        </h1>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-tighter text-slate-400 font-bold">Good Morning</p>
            <p className="text-xs font-semibold text-slate-700">{user.penName}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
            {user.profilePic ? <img src={user.profilePic} className="w-full h-full object-cover" /> : <User size={18} className="text-orange-600" />}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-colors duration-200 ${isActive ? 'text-orange-600 scale-110' : 'text-slate-400'}`}
            >
              {item.icon}
              <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
