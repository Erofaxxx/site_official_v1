import React from 'react';
import { Send, BarChart3 } from 'lucide-react';
import { SectionProps } from '../types';

export const Footer: React.FC<SectionProps> = ({ onOpenModal, onNavigate }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Section in Footer */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 flex flex-col items-center text-center text-white mb-16 shadow-2xl shadow-indigo-900/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Готовы снизить CPS и понять,<br/>что реально приносит продажи?
          </h2>
          <button 
            onClick={onOpenModal}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-indigo-500/50 mb-6"
          >
            Обсудить проект
          </button>
          <a href="https://t.me/Ask_Tab" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <Send size={16} /> Напишите в Telegram: @Ask_Tab
          </a>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 border-b border-slate-100 pb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white">
               <BarChart3 size={14} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg text-slate-900">Ask Tab</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            <a 
              href="/privacy" 
              onClick={(e) => handleNavClick(e, '/privacy')}
              className="hover:text-indigo-600 transition-colors"
            >
              Политика конфиденциальности
            </a>
            <a 
              href="/terms" 
              onClick={(e) => handleNavClick(e, '/terms')}
              className="hover:text-indigo-600 transition-colors"
            >
              Пользовательское соглашение
            </a>
          </div>

          <a href="https://t.me/Ask_Tab" className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800">
             @Ask_Tab
          </a>
        </div>

        <div className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Ask Tab. Все права защищены.
        </div>
      </div>
    </footer>
  );
};