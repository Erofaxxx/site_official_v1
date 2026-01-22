import React from 'react';
import { ArrowDown, CheckCircle2, Search, Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Step = ({ number, title, isLast = false }: { number: number, title: string, isLast?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: number * 0.1 }}
    className="flex gap-4 relative"
  >
    <div className="flex flex-col items-center">
      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center text-sm z-10 ring-4 ring-white">
        {number}
      </div>
      {!isLast && <div className="w-0.5 h-full bg-indigo-100 absolute top-8 left-4 -translate-x-1/2 -z-0"></div>}
    </div>
    <div className="pb-8 pt-1">
      <h3 className="text-base sm:text-lg font-medium text-slate-800 leading-snug">{title}</h3>
    </div>
  </motion.div>
);

const BenefitCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300"
  >
    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
      <Icon size={24} />
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-2">{title}</h4>
    <p className="text-slate-600 text-sm">{desc}</p>
  </motion.div>
);

export const Solution: React.FC = () => {
  return (
    <section id="solution" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Как Ask Tab снижает CPS</h2>
          <p className="text-lg text-slate-600">
            Мы объединяем данные из Яндекс Директа, Метрики и CRM и превращаем их в управленческие решения.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Vertical Flow */}
          <div className="bg-white p-8 rounded-3xl shadow-soft border border-slate-100">
             <div className="space-y-1">
              <Step number={1} title="Сбор данных по визитам (Visit ID)" />
              <Step number={2} title="Сбор траекторий по Client ID (от первого визита к последнему)" />
              <Step number={3} title="Фильтр по UTM первого визита (нужная рекламная кампания)" />
              <Step number={4} title="Единая таблица клиентов: 1 клиент = 1 строка (все визиты и цели)" />
              <Step number={5} title="ML-ранжирование факторов и критичных комбинаций" />
              <Step number={6} title="Сверхкритичные сегменты → приоритизация действий" />
              <Step number={7} title="Запрос в Яндекс Директ: проверяем настройки кампаний/объявлений" />
              <Step number={8} title="Рекомендации по шаблону: что ограничить, что усилить, что исправить" isLast={true} />
             </div>
          </div>

          {/* Benefits */}
          <div className="flex flex-col gap-6 sticky top-24">
             <div className="mb-4">
               <h3 className="text-2xl font-bold text-slate-900 mb-6">Что вы получите</h3>
             </div>
             <BenefitCard 
               icon={Search}
               title="Понимание, где теряются деньги"
               desc="Анализ всей воронки: трафик, поведение на сайте, финальные продажи в CRM."
             />
             <BenefitCard 
               icon={Target}
               title="Список критичных сегментов"
               desc="Четкое разделение: какие сегменты приносят продажи, а какие просто тратят бюджет."
             />
             <BenefitCard 
               icon={CheckCircle2}
               title="План действий в Директе"
               desc="Готовые инструкции по таргетингу, ставкам и ограничениям для снижения CPS."
             />
          </div>
        </div>
      </div>
    </section>
  );
};