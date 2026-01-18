
import React from 'react';
import { Heart, UserPlus, MessageCircle, Star, ChevronRight, BellOff } from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'like' | 'follow' | 'comment' | 'system';
  user?: { name: string; avatar: string };
  message: string;
  time: string;
  read: boolean;
  actionLabel?: string;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  { id: '1', type: 'follow', user: { name: 'Kiran Reddy', avatar: 'https://picsum.photos/seed/kiran/100' }, message: 'started following you.', time: '2m ago', read: false, actionLabel: 'Follow Back' },
  { id: '2', type: 'like', user: { name: 'Asha Singh', avatar: 'https://picsum.photos/seed/asha/100' }, message: 'liked your story "The Midnight Echo".', time: '1h ago', read: false },
  { id: '3', type: 'comment', user: { name: 'Rahul V', avatar: 'https://picsum.photos/seed/rahul/100' }, message: 'commented: "This brought tears to my eyes, so beautiful!"', time: '3h ago', read: true },
  { id: '4', type: 'system', message: 'Your story "Chai and Raindrops" is trending in Mumbai!', time: '1d ago', read: true },
  { id: '5', type: 'follow', user: { name: 'Sneha Kapur', avatar: 'https://picsum.photos/seed/sneha/100' }, message: 'started following you.', time: '2d ago', read: true, actionLabel: 'Follow Back' },
];

const Notifications: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart size={14} className="fill-red-500 text-red-500" />;
      case 'follow': return <UserPlus size={14} className="text-green-600" />;
      case 'comment': return <MessageCircle size={14} className="text-blue-500" />;
      default: return <Star size={14} className="text-orange-500" />;
    }
  };

  return (
    <div className="p-4 space-y-6 animate-in fade-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Notifications</h2>
        <button className="p-2 text-slate-400 hover:text-slate-600"><BellOff size={20} /></button>
      </div>

      {MOCK_NOTIFICATIONS.length > 0 ? (
        <div className="space-y-8">
          {/* Grouped sections */}
          <section className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-1">Recent Activities</h3>
            <div className="space-y-3">
              {MOCK_NOTIFICATIONS.map(notif => (
                <div 
                  key={notif.id} 
                  className={`flex gap-4 p-4 rounded-[2rem] border transition-all ${notif.read ? 'bg-white border-slate-50' : 'bg-orange-50/50 border-orange-100 shadow-sm shadow-orange-100/20'}`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-100 border-2 border-white shadow-sm">
                      {notif.user ? (
                        <img src={notif.user.avatar} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-orange-100 text-orange-600">
                          <Star size={20} />
                        </div>
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-50">
                      {getIcon(notif.type)}
                    </div>
                  </div>

                  <div className="flex-1 space-y-1">
                    <p className="text-sm text-slate-800 leading-snug">
                      {notif.user && <span className="font-bold">{notif.user.name} </span>}
                      <span className="font-medium text-slate-600">{notif.message}</span>
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{notif.time}</span>
                      {notif.actionLabel && (
                        <button className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-full uppercase tracking-tighter hover:bg-slate-800 transition-colors">
                          {notif.actionLabel}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="text-center py-4">
            <button className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-orange-500 transition-colors">
              Clear All Notifications
            </button>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
            <Heart className="text-slate-200" size={32} />
          </div>
          <p className="text-slate-400 font-medium">No new alerts yet.</p>
        </div>
      )}
    </div>
  );
};

export default Notifications;
