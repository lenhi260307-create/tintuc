
import React from 'react';

interface HeaderProps {
  onAvatarClick: () => void;
  onInfoClick?: () => void;
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
  isLoggedIn?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onAvatarClick, onInfoClick, showBack, onBack, title, isLoggedIn }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="px-4 py-3 flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button onClick={onBack} className="flex items-center justify-center w-8 h-8 -ml-1">
              <span className="material-symbols-outlined font-bold text-slate-800">arrow_back_ios</span>
            </button>
          ) : (
            <button className="material-icons-round text-primary text-3xl">menu</button>
          )}
          
          {title ? (
            <h2 className="text-base font-bold text-slate-900 truncate max-w-[200px]">{title}</h2>
          ) : (
            <h1 className="text-xl font-extrabold tracking-tighter text-primary">VN<span className="text-slate-900">NEWS</span></h1>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!showBack && (
            <button 
              onClick={onInfoClick}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors group"
            >
              <span className="material-icons-round text-slate-400 group-hover:text-primary transition-colors">info</span>
            </button>
          )}

          {showBack ? (
             <button className="flex items-center justify-center w-10 h-10">
               <span className="material-symbols-outlined text-slate-900">share</span>
             </button>
          ) : (
            <>
              <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-icons-round text-slate-600">search</span>
              </button>
              
              {isLoggedIn ? (
                <button 
                  onClick={onAvatarClick}
                  className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden ring-2 ring-transparent active:ring-primary/20 transition-all shadow-sm"
                >
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhR4cn2KzAuJjZPw5F5FxVvMTsBj6lM438tWoSiG6YesfqLDRyhoNmwT-WerCbaX_loajZJRBC36z5_pJwof_GVOIorMTIlPjJmAojBSuPTWqMbYsfiejoQ9eBE1RENQ2Rv7XuYEij1RywNF7LBTivFojTGQcYhVL__mdQVENkSeJZhZ5mad12YuFAjFXRtyvA3HqA2G9KpjATBKCU7JnNdrN6h7fRpa0GzRX3ml69GYg5uJm7n6N-O1R_2zsQJYPnpLW7q49_Na8"
                    alt="Avatar"
                  />
                </button>
              ) : (
                <button 
                  onClick={onAvatarClick}
                  className="ml-1 px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black rounded-full hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  ĐĂNG NHẬP
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
