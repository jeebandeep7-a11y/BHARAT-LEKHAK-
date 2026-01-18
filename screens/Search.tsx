
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, X, Filter, ChevronRight, User, Heart, BookOpen, TrendingUp } from 'lucide-react';
import { MOCK_STORIES } from '../services/mockData';
import { CATEGORIES } from '../constants';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStories = useMemo(() => {
    return MOCK_STORIES.filter(story => {
      const matchesQuery = story.title.toLowerCase().includes(query.toLowerCase()) || 
                          story.authorName.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = activeFilter === 'All' || story.category === activeFilter;
      return matchesQuery && matchesFilter;
    });
  }, [query, activeFilter]);

  return (
    <div className="p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Search Header */}
      <div className="sticky top-0 z-30 pt-2 pb-4 bg-slate-50/80 backdrop-blur-md -mx-4 px-4">
        <div className="relative group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search stories, authors..." 
            className="w-full pl-12 pr-12 py-4 bg-white border border-slate-100 rounded-3xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500/10 focus:border-orange-200 transition-all font-medium"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-slate-100 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Quick Filters */}
      <section>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 shadow-sm"><Filter size={18} /></button>
          {['All', ...CATEGORIES].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeFilter === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-100' : 'bg-white text-slate-500 border border-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {query === '' ? (
        <>
          {/* Trending Searches */}
          <section className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <TrendingUp size={14} /> Trending Searches
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Varanasi', 'Monsoon Tales', 'Sitar Melody', 'Love in Mumbai'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-4 py-2 bg-white rounded-full text-xs font-bold text-slate-600 border border-slate-100 shadow-sm hover:border-orange-200"
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          {/* Popular Authors */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Popular Writers</h3>
              <button className="text-[10px] font-bold text-orange-600 uppercase">See More</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2].map(i => (
                <div key={i} className="bg-white p-4 rounded-3xl border border-slate-50 shadow-sm flex flex-col items-center text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-orange-100 p-1 border border-white">
                    <img src={`https://picsum.photos/seed/author${i}/200`} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Master_Scribe</h4>
                    <p className="text-[10px] text-slate-400 font-bold">14.2k Followers</p>
                  </div>
                  <button className="w-full py-2 bg-slate-900 text-white text-[10px] font-bold rounded-xl uppercase tracking-tighter">Follow</button>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        /* Search Results */
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">
              Found {filteredStories.length} results
            </h3>
          </div>
          {filteredStories.length > 0 ? (
            <div className="space-y-4">
              {filteredStories.map(story => (
                <Link key={story.id} to={`/read/${story.id}`} className="flex gap-4 bg-white p-3 rounded-2xl border border-slate-50 shadow-sm group">
                  <div className="w-20 h-24 rounded-xl overflow-hidden shadow-inner flex-shrink-0">
                    <img src={story.coverImage} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-bold text-slate-800 leading-tight font-serif text-lg">{story.title}</h4>
                    <p className="text-[10px] font-bold text-orange-500 mt-1 uppercase tracking-tighter">{story.authorName}</p>
                    <div className="flex items-center gap-3 mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      <span className="flex items-center gap-1"><Heart size={10} className="text-red-400" /> {story.likes}</span>
                      <span className="flex items-center gap-1"><BookOpen size={10} /> {story.reads}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <ChevronRight size={18} className="text-slate-300" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                <SearchIcon className="text-slate-300" size={32} />
              </div>
              <div>
                <p className="text-slate-800 font-bold">No results found</p>
                <p className="text-xs text-slate-400">Try checking your spelling or use different keywords.</p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Search;
