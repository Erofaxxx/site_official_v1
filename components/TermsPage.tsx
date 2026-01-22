import React from 'react';
import { BarChart3, ArrowLeft } from 'lucide-react';
import { PageProps } from '../types';

export const TermsPage: React.FC<PageProps> = ({ onGoBack }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900">
      {/* Compact Header */}
      <header className="border-b border-slate-200 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[840px] mx-auto px-4 sm:px-6 flex justify-between items-center">
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); onGoBack(); }}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <BarChart3 size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">Ask Tab</span>
          </a>
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); onGoBack(); }}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft size={16} />
            Назад на главную
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="flex-grow py-12 px-4 sm:px-6">
        <div className="max-w-[840px] mx-auto">
          {/* Disclaimer Placeholder */}
          <div className="mb-8 p-4 bg-blue-50 text-blue-800 text-sm rounded-lg border border-blue-100 flex items-start gap-3">
             <div className="font-bold text-lg">ℹ️</div>
             <div>Плейсхолдеры {'{{...}}'} будут заменены на реквизиты владельца сайта после их предоставления.</div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-slate-900">Пользовательское соглашение</h1>
          <p className="text-slate-500 mb-8">Дата вступления в силу: {'{{DATE}}'}</p>
          
          <div className="space-y-8 text-slate-700 leading-relaxed">
             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">1. Общие положения</h2>
               <div className="space-y-2">
                 <p>1.1. Настоящее Пользовательское соглашение (далее — “Соглашение”) регулирует условия использования сайта {'{{DOMAIN}}'} (далее — “Сайт”).</p>
                 <p>1.2. Владелец Сайта: {'{{LEGAL_NAME}}'} (далее — “Администрация”).</p>
                 <p>1.3. Используя Сайт, пользователь подтверждает согласие с условиями Соглашения.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">2. Назначение сайта</h2>
               <div className="space-y-2">
                 <p>2.1. Сайт предназначен для информирования о продукте Ask Tab и для приема заявок на консультацию/внедрение.</p>
                 <p>2.2. Сайт не является публичной офертой, если прямо не указано иное.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">3. Заявки и коммуникации</h2>
               <div className="space-y-2">
                 <p>3.1. Пользователь может оставить заявку, указав телефон и email (а также иные поля, если они присутствуют в форме).</p>
                 <p>3.2. Отправляя заявку, пользователь подтверждает, что предоставленные данные корректны, и дает согласие на связь по указанным контактам.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">4. Интеллектуальная собственность</h2>
               <div className="space-y-2">
                 <p>4.1. Все материалы Сайта (тексты, дизайн, элементы интерфейса, логотипы) принадлежат Администрации или используются на законных основаниях.</p>
                 <p>4.2. Копирование и распространение материалов допускается только с письменного согласия Администрации.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">5. Ограничение ответственности</h2>
               <div className="space-y-2">
                 <p>5.1. Администрация стремится поддерживать актуальность информации, но не гарантирует ее полноту и безошибочность.</p>
                 <p>5.2. Администрация не несет ответственности за убытки, возникшие в результате использования Сайта или невозможности его использования.</p>
                 <p>5.3. Сайт может содержать ссылки на сторонние ресурсы; Администрация не отвечает за их содержание.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">6. Обработка персональных данных</h2>
               <div className="space-y-2">
                 <p>6.1. Обработка персональных данных осуществляется в соответствии с Политикой конфиденциальности (/privacy).</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">7. Изменение условий</h2>
               <div className="space-y-2">
                 <p>7.1. Администрация вправе изменять Соглашение. Актуальная версия всегда доступна на странице /terms.</p>
                 <p>7.2. Продолжение использования Сайта означает согласие пользователя с изменениями.</p>
               </div>
             </section>
             
             <section className="mt-12 pt-8 border-t border-slate-100 bg-slate-50 p-6 rounded-xl">
               <h3 className="text-lg font-bold text-slate-900 mb-4">Контакты</h3>
               <div className="space-y-1 text-slate-700">
                 <p>Email: {'{{CONTACT_EMAIL}}'}</p>
                 <p>Telegram: @Ask_Tab</p>
                 <p>Администрация: {'{{LEGAL_NAME}}'}</p>
               </div>
             </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400 bg-slate-50">
        © {new Date().getFullYear()} Ask Tab. Все права защищены.
      </footer>
    </div>
  );
};