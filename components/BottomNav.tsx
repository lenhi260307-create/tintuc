
import React from 'react';

const BottomNav: React.FC = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 z-50">
      <div className="flex justify-around items-center pt-3 pb-2">
        <div className="flex flex-col items-center gap-1 text-primary">
          <span className="material-icons-round">home</span>
          <span className="text-[10px] font-bold">Trang chủ</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-icons-round">explore</span>
          <span className="text-[10px] font-medium">Khám phá</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-icons-round">bookmark_border</span>
          <span className="text-[10px] font-medium">Đã lưu</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <div className="relative">
            <span className="material-icons-round">notifications</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary border-2 border-white rounded-full"></span>
          </div>
          <span className="text-[10px] font-medium">Thông báo</span>
        </div>
      </div>
      <div className="h-6 w-full flex justify-center items-end pb-2">
        <div className="w-32 h-1.5 bg-slate-200 rounded-full"></div>
      </div>
    </footer>
  );
};

export default BottomNav;
