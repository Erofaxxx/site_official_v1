import React, { useState, useEffect } from 'react';
import { Menu, X, BarChart3, Send } from 'lucide-react';
import { SectionProps } from '../types';

export const Header: React.FC<SectionProps> = ({ onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isScrolled || mobileMenuOpen
          ? 'bg-white/90 backdrop-blur-md border-slate-200 py-3 shadow-sm' 
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <BarChart3 size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">Ask Tab</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">О нас</button>
            <button onClick={() => scrollToSection('solution')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Решение</button>
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-6">
            <a 
              href="https://t.me/Ask_Tab" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              <Send size={14} />
              @Ask_Tab
            </a>
            <button 
              onClick={onOpenModal}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-xl transition-colors shadow-lg shadow-slate-900/20"
            >
              Обсудить проект
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-4 shadow-xl flex flex-col gap-4">
          <button onClick={() => scrollToSection('about')} className="text-left py-2 font-medium text-slate-700">О нас</button>
          <button onClick={() => scrollToSection('solution')} className="text-left py-2 font-medium text-slate-700">Решение</button>
          <div className="h-px bg-slate-100 my-1"></div>
          <a href="https://t.me/Ask_Tab" className="flex items-center gap-2 py-2 text-indigo-600 font-medium">
            <Send size={16} /> @Ask_Tab
          </a>
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal();
            }}
            className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium"
          >
            Обсудить проект
          </button>
        </div>
      )}
    </header>
  );
};