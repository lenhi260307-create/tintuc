
import React from 'react';
import { Article } from '../types';
import { HERO_ARTICLE, HOT_NEWS, WORLD_NEWS, ENTERTAINMENT_NEWS } from '../data';

interface HomeViewProps {
  onArticleClick: (id: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onArticleClick }) => {
  return (
    <div className="pb-24">
      {/* Category Slider */}
      <nav className="flex overflow-x-auto hide-scrollbar px-4 py-3 gap-6 text-sm font-semibold whitespace-nowrap bg-white border-b border-slate-100 sticky top-14 z-40">
        <a className="text-primary border-b-2 border-primary pb-1" href="#">Mới nhất</a>
        <a className="text-slate-500" href="#">Thời sự</a>
        <a className="text-slate-500" href="#">Kinh doanh</a>
        <a className="text-slate-500" href="#">Thế giới</a>
        <a className="text-slate-500" href="#">Thể thao</a>
        <a className="text-slate-500" href="#">Giải trí</a>
        <a className="text-slate-500" href="#">Công nghệ</a>
      </nav>

      {/* Breaking News Ticker */}
      <div className="bg-red-50 py-2 px-4 flex items-center gap-3">
        <span className="bg-primary text-[10px] font-bold text-white px-2 py-0.5 rounded uppercase tracking-wider">Nóng</span>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-medium truncate text-primary">Cập nhật: Chỉ số kinh tế quý 3 tăng trưởng mạnh mẽ hơn dự kiến...</p>
        </div>
      </div>

      {/* Hero Article */}
      <section className="p-4" onClick={() => onArticleClick(HERO_ARTICLE.id)}>
        <div className="relative rounded-xl overflow-hidden shadow-lg aspect-[16/9] group cursor-pointer transition-transform active:scale-[0.98]">
          <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={HERO_ARTICLE.imageUrl} alt={HERO_ARTICLE.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-5">
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-sm self-start mb-2 uppercase">Tiêu điểm</span>
            <h2 className="text-xl font-bold text-white leading-tight mb-2">{HERO_ARTICLE.title}</h2>
            <div className="flex items-center gap-3 text-white/70 text-xs">
              <span>{HERO_ARTICLE.timestamp}</span>
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
              <span>{HERO_ARTICLE.category}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tin Nóng Section */}
      <section className="px-4 py-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Tin Nóng 24h
          </h3>
          <span className="text-primary text-xs font-bold uppercase">Xem tất cả</span>
        </div>
        <div className="space-y-4">
          {HOT_NEWS.map((article, index) => (
            <div key={article.id} className="flex gap-4 items-start cursor-pointer group" onClick={() => onArticleClick(article.id)}>
              <span className="text-3xl font-black text-slate-100 italic group-hover:text-primary transition-colors">0{index + 1}</span>
              <div className="flex-1 border-b border-slate-50 pb-4">
                <h4 className="font-bold text-sm leading-snug line-clamp-2 text-slate-800 group-hover:text-primary transition-colors">{article.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{article.category} • {article.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* World Section */}
      <section className="bg-slate-50 my-6 py-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Thế giới
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {WORLD_NEWS.map(article => (
            <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer" onClick={() => onArticleClick(article.id)}>
              <div className="h-28 overflow-hidden">
                <img className="w-full h-full object-cover" src={article.imageUrl} alt={article.title} />
              </div>
              <div className="p-3">
                <h4 className="font-bold text-xs line-clamp-2 leading-relaxed">{article.title}</h4>
                <p className="text-[10px] text-slate-400 mt-2 italic">{article.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Entertainment List */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
            Giải trí
          </h3>
        </div>
        <div className="space-y-4">
          {ENTERTAINMENT_NEWS.map(article => (
            <div key={article.id} className="flex gap-4 cursor-pointer" onClick={() => onArticleClick(article.id)}>
              <div className="w-32 h-20 shrink-0 rounded-lg overflow-hidden shadow-sm">
                <img className="w-full h-full object-cover" src={article.imageUrl} alt={article.title} />
              </div>
              <div>
                <h4 className="font-bold text-sm line-clamp-2 leading-tight">{article.title}</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{article.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
