
import React from 'react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-4 overflow-hidden">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-white rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in slide-in-from-bottom-8 duration-500">
        
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-primary to-red-700 opacity-10"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        
        <div className="relative p-8 text-center pt-12">
          {/* Avatar / Icon Circle */}
          <div className="mx-auto w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6 ring-4 ring-slate-50 rotate-3 transition-transform hover:rotate-0 duration-300">
            <span className="material-icons-round text-primary text-5xl">badge</span>
          </div>

          <div className="space-y-2 mb-8">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Thông Tin Thành Viên</h3>
            <div className="w-12 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="bg-slate-50 rounded-[1.5rem] p-6 space-y-4 border border-slate-100 shadow-inner">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Họ và Tên</span>
              <span className="text-xl font-extrabold text-slate-800">Nguyễn Nhật Phát</span>
            </div>
            
            <div className="h-px w-full bg-slate-200/50"></div>
            
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Mã Số Sinh Viên</span>
              <span className="text-xl font-mono font-bold text-primary tracking-wider">2274802010632</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="mt-8 w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all active:scale-[0.97] shadow-lg shadow-slate-200"
          >
            Đóng cửa sổ
          </button>
        </div>

        {/* Footer Accent */}
        <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20"></div>
      </div>
    </div>
  );
};

export default InfoModal;
