
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Save, Send, Image as ImageIcon, Hash, ChevronLeft, Type, AlignLeft, Globe, ChevronDown } from 'lucide-react';
import { CATEGORIES, INDIAN_LANGUAGES } from '../constants';
import { IndianLanguage } from '../types';

const Writer: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [language, setLanguage] = useState<IndianLanguage>("Hindi");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [autoSaving, setAutoSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    setWordCount(words);
    
    if (content || title) {
      const timer = setTimeout(() => {
        setAutoSaving(true);
        setTimeout(() => setAutoSaving(false), 2000);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [content, title]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-white animate-in slide-in-from-right duration-500">
      {/* Editor Header */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 bg-white z-20">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500"><ChevronLeft /></button>
        <div className="flex items-center gap-4">
          <span className={`text-[10px] font-bold uppercase tracking-widest transition-opacity duration-300 ${autoSaving ? 'opacity-100 text-green-500' : 'opacity-0'}`}>
            Draft Saved
          </span>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 rounded-full text-xs font-bold text-white shadow-lg shadow-orange-100">
            <Send size={14} /> Publish
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        {/* Language & Category Row */}
        <div className="flex gap-3 overflow-visible">
          <div className="relative flex-1">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700"
            >
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-orange-500" />
                <span>{language}</span>
              </div>
              <ChevronDown size={14} className={`transition-transform ${showLangMenu ? 'rotate-180' : ''}`} />
            </button>
            
            {showLangMenu && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 max-h-60 overflow-y-auto p-2">
                {INDIAN_LANGUAGES.map(lang => (
                  <button 
                    key={lang}
                    onClick={() => { setLanguage(lang as IndianLanguage); setShowLangMenu(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-colors ${language === lang ? 'bg-orange-500 text-white' : 'hover:bg-slate-50 text-slate-600'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700 appearance-none focus:outline-none"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cover Upload */}
        <div className="relative h-44 w-full bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 space-y-2 group hover:border-orange-200 hover:bg-orange-50/30 transition-all cursor-pointer">
          <div className="p-3 bg-white rounded-2xl shadow-sm">
            <ImageIcon size={28} className="group-hover:text-orange-500 transition-colors" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest">Story Cover</p>
          <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
        </div>

        {/* Inputs */}
        <div className="space-y-6">
          <input 
            type="text" 
            placeholder="Give your story a title..." 
            className="w-full text-3xl font-bold font-serif placeholder:text-slate-200 border-none focus:outline-none focus:ring-0 leading-tight"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea 
            placeholder="Write your heart out..."
            className="w-full min-h-[500px] text-lg font-mukta leading-relaxed placeholder:text-slate-200 border-none focus:outline-none focus:ring-0 resize-none"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
        </div>
      </div>

      {/* Editor Toolbar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/90 backdrop-blur-md border-t border-slate-100 px-6 py-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-6 text-slate-400">
          <button className="hover:text-orange-500 transition-colors"><Type size={20} /></button>
          <button className="hover:text-orange-500 transition-colors"><AlignLeft size={20} /></button>
          <button className="hover:text-orange-500 transition-colors"><Hash size={20} /></button>
          <button className="hover:text-orange-500 transition-colors"><Camera size={20} /></button>
        </div>
        <div className="text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full uppercase tracking-tighter">
          {wordCount} words
        </div>
      </div>
    </div>
  );
};

export default Writer;
