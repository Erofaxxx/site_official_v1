import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8">Команда и подход</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Check size={14} strokeWidth={3} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Data-driven</h4>
                  <p className="text-slate-600">Решения на основе фактов и вероятностных моделей.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Check size={14} strokeWidth={3} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">ML-приоритизация</h4>
                  <p className="text-slate-600">Ранжируем факторы по влиянию на финансовый результат.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Check size={14} strokeWidth={3} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">ИИ-агенты</h4>
                  <p className="text-slate-600">Автоматизируем сложный анализ и подготовку рекомендаций.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-sm font-medium text-slate-700">
                ✨ Подходит для компаний с активным трафиком и регулярными продажами.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Abstract visual for 'About' */}
            <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600 to-indigo-900 shadow-2xl flex items-center justify-center relative">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] opacity-20 mix-blend-overlay bg-cover bg-center"></div>
               <div className="text-white text-center p-8 z-10">
                 <div className="text-6xl font-bold mb-2">CPS</div>
                 <div className="text-indigo-200 text-xl">Снижение стоимости продажи</div>
                 <div className="mt-8 flex justify-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-white opacity-40"></div>
                   <div className="w-2 h-2 rounded-full bg-white"></div>
                   <div className="w-2 h-2 rounded-full bg-white opacity-40"></div>
                 </div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};