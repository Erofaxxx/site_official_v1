import React from 'react';
import { Lightbulb } from 'lucide-react';

export const CaseSimulation: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12">Пример инсайта</h2>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 text-left relative group hover:-translate-y-1 transition-transform duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-300"></div>
          
          <div className="p-8 md:p-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-amber-100 text-amber-600 p-3 rounded-xl shrink-0">
                <Lightbulb size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Инсайт ИИ-агента</h3>
                <p className="text-sm text-slate-500">Автоматический анализ кампании #2938</p>
              </div>
            </div>

            <div className="space-y-4 font-mono text-sm md:text-base text-slate-700 bg-slate-50 p-6 rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                <span className="font-bold text-slate-900 min-w-[100px]">Сегмент:</span>
                <span>женщины 25–35, мобильные, СПб</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                <span className="font-bold text-red-600 min-w-[100px]">Проблема:</span>
                <span>высокий расход, низкая доля сделок</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                <span className="font-bold text-slate-900 min-w-[100px]">Причина:</span>
                <span>трафик не соответствует продукту / слабая посадка</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4 pb-0">
                <span className="font-bold text-green-600 min-w-[100px]">Действие:</span>
                <span>сузить таргетинг, пересобрать условия, проверить посадочную</span>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
               <span>Ask Tab Core Analysis</span>
               <span>Generated in 1.2s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};