
import React, { useEffect } from 'react';
import { DETAIL_ARTICLE } from '../data';

const ArticleDetailView: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <main className="max-w-screen-md mx-auto pb-32">
        {/* Breadcrumbs */}
        <div className="px-4 pt-4">
          <nav className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide">
            <span className="text-slate-400">Trang chủ</span>
            <span className="material-symbols-outlined !text-[14px] text-slate-400">chevron_right</span>
            <span className="text-primary">Thời sự</span>
          </nav>
        </div>

        {/* Header Content */}
        <article>
          <section className="px-4">
            <h1 className="text-slate-900 tracking-tight text-2xl md:text-3xl font-extrabold leading-tight py-6">
              {DETAIL_ARTICLE.title}
            </h1>

            {/* Author Metadata */}
            <div className="flex items-center justify-between py-4 border-y border-slate-50 mb-6">
              <div className="flex items-center gap-3">
                <img 
                  className="rounded-full h-10 w-10 border border-slate-100 object-cover" 
                  src={DETAIL_ARTICLE.author?.avatar} 
                  alt={DETAIL_ARTICLE.author?.name} 
                />
                <div className="flex flex-col">
                  <p className="text-slate-900 text-sm font-bold">{DETAIL_ARTICLE.author?.name}</p>
                  <p className="text-slate-400 text-[10px] font-medium">{DETAIL_ARTICLE.timestamp}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 rounded-full bg-slate-50 text-slate-600">
                  <span className="material-symbols-outlined !text-xl">bookmark</span>
                </button>
                <button className="p-2 rounded-full bg-slate-50 text-slate-600">
                  <span className="material-symbols-outlined !text-xl">text_increase</span>
                </button>
              </div>
            </div>
          </section>

          {/* Featured Image */}
          <figure className="mb-8">
            <div className="w-full aspect-[16/9] overflow-hidden">
               <img src={DETAIL_ARTICLE.imageUrl} className="w-full h-full object-cover" alt="Featured" />
            </div>
            <figcaption className="px-4 pt-3 text-xs text-slate-500 italic leading-relaxed text-center">
              Trung tâm điều hành thông minh (IOC) sẽ là trái tim của hạ tầng số thành phố Hà Nội trong giai đoạn tới. Ảnh: Reuters.
            </figcaption>
          </figure>

          {/* Article Body */}
          <section className="px-4 text-slate-700 leading-relaxed space-y-6">
            <p className="font-bold text-lg text-slate-900 leading-snug">
              {DETAIL_ARTICLE.content?.[0]}
            </p>
            <p>{DETAIL_ARTICLE.content?.[1]}</p>
            
            <h2 className="text-xl font-bold text-slate-900 mt-8">Hệ sinh thái dữ liệu mở</h2>
            <p>{DETAIL_ARTICLE.content?.[2]}</p>

            <div className="my-8 p-6 bg-red-50/50 border-l-4 border-primary rounded-r-lg shadow-sm">
              <p className="italic text-slate-800 text-base leading-relaxed">
                "Việc xây dựng đô thị thông minh không chỉ là bài toán về công nghệ, mà là bài toán về nâng cao chất lượng sống cho mỗi người dân thủ đô." 
                <span className="block mt-4 font-bold not-italic text-sm uppercase tracking-wider text-slate-500">— Đại diện Sở Thông tin và Truyền thông.</span>
              </p>
            </div>

            <p>{DETAIL_ARTICLE.content?.[3]}</p>
          </section>

          {/* Tags */}
          <section className="px-4 py-8 flex flex-wrap gap-2">
            {DETAIL_ARTICLE.tags?.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider">{tag}</span>
            ))}
          </section>

          {/* Related Articles (Mini Preview) */}
          <section className="mt-6 border-t border-slate-50 bg-slate-50/30 px-4 py-8">
            <h3 className="text-lg font-extrabold text-slate-900 mb-6 flex items-center gap-2">
               <span className="w-1.5 h-6 bg-primary rounded-full"></span>
               Có thể bạn quan tâm
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4 group cursor-pointer">
                <div className="flex-1">
                  <h4 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">Thị trường bất động sản vùng ven Hà Nội khởi sắc nhờ hạ tầng mới</h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-2">Đời sống • 2 giờ trước</p>
                </div>
                <div className="w-24 h-16 shrink-0 rounded-lg overflow-hidden shadow-sm">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFkLfzs-OI9NKzmH5Crkb3bctFG32099w3pr7ORi3lNTN9OqAuK3RgbxO6GhdujeysuxueGAzpqMTB82Xa8r07tQ-HNrox10CX_KOP49t8dHe2q4pIFvmb0l7CPvdWhMNtMCmj8VD8GNwUXI6riYpmnVLx54x6Mh0jz1Uu_WaMBxvb7D7OOM5InB2VmT0Ye8WI2CZfXV4flkO0wkKG7CqSYMyiCa4EKY4aE0p0P_uXVEsjkeXwG7JIdb-sKsKWO00dkgEGNxPxLB0" className="w-full h-full object-cover" alt="Related 1" />
                </div>
              </div>
              <div className="flex gap-4 group cursor-pointer">
                <div className="flex-1">
                  <h4 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">Lễ hội khinh khí cầu quốc tế lần đầu tiên tổ chức tại hồ Hoàn Kiếm</h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-2">Văn hóa • 5 giờ trước</p>
                </div>
                <div className="w-24 h-16 shrink-0 rounded-lg overflow-hidden shadow-sm">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz55EwfRCmU4N1DISq7yeqlMO-a-tYrN99pa1n_JLd_L6CpCNlDfULitTk0e53sX4ngVqlW699mpoqoeMR4a6w_RhfYnYD8jPDdG02pT-ynhkZkpEHKzS2xA7yffvpIYtqVuUsXj7ez5qVe3P01ROCjNQVNgqVcyvz_-SxGlsY438enMAItcGXp-MqCQQ9TmcMdvaDcruveA4yr0-yh-aXZDd8w3wpsgKT3Tge_tn-zkhREOS0AO3cn2sc_laub_NhAUyCrbMaMGc" className="w-full h-full object-cover" alt="Related 2" />
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Detail Interaction Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 pt-3 pb-8 flex items-center justify-between z-50">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-1.5 text-slate-500 group">
            <span className="material-symbols-outlined !text-xl group-hover:text-primary">thumb_up</span>
            <span className="text-xs font-bold">{DETAIL_ARTICLE.stats?.likes}</span>
          </button>
          <button className="flex items-center gap-1.5 text-slate-500 group">
            <span className="material-symbols-outlined !text-xl group-hover:text-primary">chat_bubble</span>
            <span className="text-xs font-bold">{DETAIL_ARTICLE.stats?.comments}</span>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center size-9 rounded-full text-slate-500 bg-slate-50 active:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined !text-xl">bookmark</span>
          </button>
          <button className="flex items-center justify-center size-9 rounded-full bg-primary text-white shadow-lg shadow-primary/30 active:scale-95 transition-transform">
            <span className="material-symbols-outlined !text-xl">ios_share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetailView;
