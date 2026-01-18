
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_STORIES } from '../services/mockData';
import { ChevronLeft, MoreVertical, Share2, Heart, BookMarked, Settings2, Minus, Plus } from 'lucide-react';

const Reader: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fontSize, setFontSize] = useState(18);
  const [theme, setTheme] = useState<'light' | 'sepia' | 'dark'>('light');
  const [showSettings, setShowSettings] = useState(false);
  const story = MOCK_STORIES.find(s => s.id === id);

  if (!story) return <div className="p-10 text-center">Story not found</div>;

  const themeClasses = {
    light: "bg-white text-slate-800",
    sepia: "bg-[#F4ECD8] text-[#5B4636]",
    dark: "bg-slate-900 text-slate-300"
  };

  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${themeClasses[theme]}`}>
      {/* Header */}
      <div className={`sticky top-0 z-50 flex items-center justify-between px-4 py-4 ${theme === 'light' ? 'bg-white/90' : theme === 'sepia' ? 'bg-[#F4ECD8]/90' : 'bg-slate-900/90'} backdrop-blur-sm border-b border-black/5`}>
        <button onClick={() => navigate(-1)} className="p-2 -ml-2"><ChevronLeft /></button>
        <div className="flex-1 px-4 text-center">
          <h1 className="text-xs font-bold uppercase tracking-widest truncate opacity-60">{story.title}</h1>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowSettings(!showSettings)} className="p-2"><Settings2 size={20} /></button>
          <button className="p-2"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Reader Settings Panel */}
      {showSettings && (
        <div className="fixed top-16 left-0 right-0 z-40 p-6 bg-white shadow-2xl animate-in slide-in-from-top border-b border-slate-100 max-w-lg mx-auto">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Font Size</span>
              <div className="flex items-center gap-4">
                <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="p-2 bg-slate-100 rounded-lg"><Minus size={16}/></button>
                <span className="text-lg font-bold w-8 text-center">{fontSize}</span>
                <button onClick={() => setFontSize(Math.min(32, fontSize + 2))} className="p-2 bg-slate-100 rounded-lg"><Plus size={16}/></button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-tighter">Theme</span>
              <div className="flex gap-2">
                {['light', 'sepia', 'dark'].map((t) => (
                  <button 
                    key={t}
                    onClick={() => setTheme(t as any)}
                    className={`w-10 h-10 rounded-full border-2 ${theme === t ? 'border-orange-500' : 'border-transparent'} shadow-inner`}
                    style={{ backgroundColor: themeClasses[t as keyof typeof themeClasses].split(' ')[0].replace('bg-', '').replace('[', '').replace(']', '') }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Image */}
      <div className="w-full h-80 relative">
        <img src={story.coverImage} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark' ? 'from-slate-900' : theme === 'sepia' ? 'from-[#F4ECD8]' : 'from-white'}`}></div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-10 relative z-10 space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="px-3 py-1 bg-orange-500 text-white text-[10px] font-bold rounded-full uppercase tracking-tighter">{story.category}</span>
            <span className="text-[10px] font-bold opacity-50 uppercase tracking-tighter">{story.readTime} min read</span>
          </div>
          <h1 className="text-4xl font-bold font-serif leading-tight">{story.title}</h1>
          <div className="flex flex-col items-center">
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">By {story.authorName}</p>
            <div className="h-0.5 w-12 bg-orange-500 mt-2"></div>
          </div>
        </div>

        <article className="font-mukta leading-relaxed text-justify space-y-6" style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}>
          {story.content.repeat(8).split('\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>
      </div>

      {/* Bottom Action Bar */}
      <div className={`fixed bottom-0 left-0 right-0 max-w-lg mx-auto p-4 border-t transition-colors ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 group">
            <Heart size={20} className="group-hover:text-red-500 transition-colors" />
            <span className="text-[10px] font-bold">342</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <BookMarked size={20} />
            <span className="text-[10px] font-bold">Save</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <Share2 size={20} />
            <span className="text-[10px] font-bold">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reader;
