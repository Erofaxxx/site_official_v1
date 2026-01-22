import React from 'react';
import { ArrowRight, BarChart2, Database, Users } from 'lucide-react';
import { SectionProps } from '../types';
import { motion } from 'framer-motion';

export const Hero: React.FC<SectionProps> = ({ onOpenModal }) => {
  const scrollToSolution = () => {
    document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-60 -z-10 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-6">
            Для бизнеса · Сквозная аналитика · ИИ-агенты
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Оптимизируйте рекламные кампании с помощью ИИ
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Сквозная аналитика «реклама → сделки»: показываем, что приносит деньги, и что изменить, чтобы снизить CPS.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-16">
            <button 
              onClick={onOpenModal}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02]"
            >
              Обсудить проект
            </button>
            <button 
              onClick={scrollToSolution}
              className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/50 text-slate-700 hover:text-indigo-700 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2 group"
            >
              Подробнее
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>

        {/* Data Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
        >
          <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100 flex items-start gap-4 hover:shadow-lg transition-shadow duration-300">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <Users size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-900 mb-1">Яндекс Директ</h3>
              <p className="text-sm text-slate-500 leading-snug">расходы, кампании, объявления</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100 flex items-start gap-4 hover:shadow-lg transition-shadow duration-300">
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
              <BarChart2 size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-900 mb-1">Яндекс Метрика</h3>
              <p className="text-sm text-slate-500 leading-snug">визиты, Client ID, поведение</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100 flex items-start gap-4 hover:shadow-lg transition-shadow duration-300">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Database size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-900 mb-1">CRM система</h3>
              <p className="text-sm text-slate-500 leading-snug">лиды, сделки, выручка</p>
            </div>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-xs font-medium text-slate-400 uppercase tracking-widest"
        >
          ML-ранжирование · мультиагентный анализ · практические рекомендации
        </motion.p>
      </div>
    </section>
  );
};