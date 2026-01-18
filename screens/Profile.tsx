
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings, LogOut, Share2, Award, Users, BookOpen, Heart, Copy, ChevronRight } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="pb-8 space-y-6 animate-in slide-in-from-bottom duration-500">
      {/* Header Info */}
      <div className="relative h-64 flex flex-col items-center justify-end pb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-b-[4rem] shadow-2xl"></div>
        <div className="absolute top-6 left-6 right-6 flex justify-between text-white">
          <button className="p-2"><Settings /></button>
          <button onClick={logout} className="p-2 flex items-center gap-2 text-xs font-bold bg-white/10 rounded-full px-4"><LogOut size={16} /> Logout</button>
        </div>
        
        <div className="relative z-10 space-y-4 text-center">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-2xl mx-auto overflow-hidden bg-white">
            <img src={user.profilePic || `https://picsum.photos/seed/${user.uid}/200`} className="w-full h-full object-cover" />
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold font-serif">{user.name}</h2>
            <p className="text-xs font-bold tracking-widest opacity-80 uppercase">@{user.penName}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 px-4">
        {[
          { icon: <Users size={16} />, label: 'Followers', val: user.followers },
          { icon: <BookOpen size={16} />, label: 'Reads', val: user.totalReads },
          { icon: <Heart size={16} />, label: 'Likes', val: user.totalLikes },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl text-center space-y-1 shadow-sm border border-slate-50">
            <div className="flex justify-center text-orange-500">{stat.icon}</div>
            <div className="text-lg font-bold text-slate-800">{stat.val >= 1000 ? (stat.val / 1000).toFixed(1) + 'k' : stat.val}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="px-6 space-y-2">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">About the Author</h3>
        <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
          "{user.bio || 'This author prefers to let their stories do the talking. Welcome to my creative sanctuary.'}"
        </p>
      </div>

      {/* Referral Section */}
      <div className="px-4">
        <div className="bg-slate-900 rounded-[2.5rem] p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Award size={100} />
          </div>
          <div className="relative z-10 space-y-4">
            <div>
              <h3 className="text-lg font-bold">Referral Program</h3>
              <p className="text-xs text-slate-400 font-medium">Earn premium badges for every writer you bring in.</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/5">
              <div className="flex-1">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Your Unique Code</p>
                <p className="text-xl font-mono font-bold tracking-widest">{user.referralCode}</p>
              </div>
              <button className="p-3 bg-orange-500 rounded-xl hover:bg-orange-600 active:scale-95 transition-all">
                <Copy size={20} />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pt-2 border-t border-white/5">
              <span>Total Referred: 0</span>
              <button className="flex items-center gap-1 text-orange-400">View Leaderboard <ChevronRight size={14}/></button>
            </div>
          </div>
        </div>
      </div>

      {/* Published Content */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Recent Works</h3>
          <button className="text-xs font-bold text-orange-600">See All</button>
        </div>
        <div className="space-y-4">
          <div className="flex gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
            <div className="w-16 h-20 rounded-lg bg-slate-100 overflow-hidden">
              <img src="https://picsum.photos/seed/profile-story/200" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h4 className="font-bold text-slate-800 leading-tight">Varanasi Nocturnes</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Published • 2 days ago</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] font-bold flex items-center gap-1 text-slate-500"><Heart size={10} /> 89</span>
                <span className="text-[10px] font-bold flex items-center gap-1 text-slate-500"><BookOpen size={10} /> 1.2k</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
