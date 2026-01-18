
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { MOCK_STORIES } from '../services/mockData';
// Added User icon import to fix "Cannot find name 'User'" error on line 41
import { Heart, BookOpen, Clock, ChevronRight, User } from 'lucide-react';

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="p-4 space-y-8 animate-in fade-in duration-500">
      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800">Explore Genres</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white text-slate-500 border border-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Story */}
      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4">Editor's Pick</h2>
        <Link to="/read/story_1" className="block relative h-64 rounded-3xl overflow-hidden shadow-2xl group">
          <img src={MOCK_STORIES[0].coverImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="bg-orange-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Trending</span>
            <h3 className="text-2xl font-bold font-serif mb-1">{MOCK_STORIES[0].title}</h3>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1"><User size={12} /> {MOCK_STORIES[0].authorName}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {MOCK_STORIES[0].readTime} min read</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Feed */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Fresh Tales</h2>
          <button className="text-xs font-bold text-orange-600 flex items-center gap-1 uppercase tracking-wider">
            View All <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="space-y-6">
          {MOCK_STORIES.slice(1).map((story) => (
            <Link key={story.id} to={`/read/${story.id}`} className="flex gap-4 group">
              <div className="w-24 h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0">
                <img src={story.coverImage} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-orange-500 text-[10px] font-bold uppercase tracking-widest mb-1">{story.category}</span>
                <h4 className="text-lg font-bold text-slate-800 leading-tight mb-1 font-serif group-hover:text-orange-600 transition-colors">
                  {story.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 mb-2 font-medium">
                  {story.content}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span className="flex items-center gap-1"><Heart size={10} className="text-red-400" /> {story.likes}</span>
                  <span className="flex items-center gap-1"><BookOpen size={10} /> {story.reads} reads</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Writers */}
      <section className="bg-orange-50 -mx-4 px-4 py-8 rounded-b-[3rem]">
        <h2 className="text-lg font-bold text-slate-800 mb-6">Pen Masters</h2>
        <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
          {[1,2,3,4].map(i => (
            <div key={i} className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-white shadow-md overflow-hidden bg-white p-0.5">
                <img src={`https://picsum.photos/seed/author${i}/200`} className="w-full h-full rounded-full object-cover" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Author_{i}</span>
              <button className="text-[9px] bg-slate-900 text-white px-3 py-1 rounded-full font-bold uppercase tracking-tighter">Follow</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
