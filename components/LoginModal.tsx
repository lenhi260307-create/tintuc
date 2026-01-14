
import React, { useState } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-hidden">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-300" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] animate-in fade-in zoom-in slide-in-from-bottom-10 duration-500">
        
        {/* Top Brand Bar */}
        <div className="h-2 bg-primary w-full"></div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                {mode === 'login' ? 'Chào mừng!' : 'Tham gia ngay'}
              </h2>
              <p className="text-slate-500 text-sm mt-2 font-medium">
                {mode === 'login' ? 'Đăng nhập để cập nhật tin tức mới nhất' : 'Tạo tài khoản để lưu bài viết và bình luận'}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-900"
            >
              <span className="material-icons-round">close</span>
            </button>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="animate-in slide-in-from-left-4 duration-300">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Họ và tên</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 material-icons-round text-slate-400 text-xl">person_outline</span>
                   <input 
                    type="text" 
                    required
                    placeholder="Nguyễn Văn A"
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none font-medium"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email / Số điện thoại</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-icons-round text-slate-400 text-xl">alternate_email</span>
                <input 
                  type="text" 
                  required
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Mật khẩu</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-icons-round text-slate-400 text-xl">lock_open</span>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none font-medium"
                />
              </div>
            </div>
            
            {mode === 'login' && (
              <div className="flex items-center justify-between text-xs font-bold px-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-500 hover:text-slate-900 transition-colors">
                  <input type="checkbox" className="rounded-md border-slate-300 text-primary focus:ring-primary size-4" />
                  <span>Duy trì đăng nhập</span>
                </label>
                <a href="#" className="text-primary hover:underline">Quên mật khẩu?</a>
              </div>
            )}

            <button 
              disabled={loading}
              className="w-full bg-primary hover:bg-red-700 disabled:bg-slate-300 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] flex justify-center items-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'
              )}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <span className="relative px-4 bg-white text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block text-center">Hoặc tiếp tục với</span>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all flex justify-center items-center gap-3 active:bg-slate-100">
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
                <span className="text-sm font-bold text-slate-700">Google</span>
              </button>
              <button className="flex-1 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all flex justify-center items-center gap-3 active:bg-slate-100">
                <span className="material-icons-round text-[#1877F2] text-2xl">facebook</span>
                <span className="text-sm font-bold text-slate-700">Facebook</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-50 px-8 py-5 text-center border-t border-slate-100">
          <p className="text-sm text-slate-500 font-medium">
            {mode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
            <button 
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="ml-2 text-primary font-black hover:underline transition-all"
            >
              {mode === 'login' ? 'Đăng ký ngay' : 'Đăng nhập'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
