import React from 'react';
import { BarChart3, ArrowLeft } from 'lucide-react';
import { PageProps } from '../types';

export const PrivacyPage: React.FC<PageProps> = ({ onGoBack }) => {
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

          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-slate-900">Политика конфиденциальности</h1>
          <p className="text-slate-500 mb-8">Дата вступления в силу: {'{{DATE}}'}</p>
          
          <div className="space-y-8 text-slate-700 leading-relaxed">
             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">1. Общие положения</h2>
               <div className="space-y-2">
                 <p>1.1. Настоящая Политика конфиденциальности (далее — “Политика”) определяет порядок обработки и защиты персональных данных пользователей сайта {'{{DOMAIN}}'} (далее — “Сайт”).</p>
                 <p>1.2. Оператор персональных данных: {'{{LEGAL_NAME}}'}, ИНН {'{{INN}}'}, ОГРН/ОГРНИП {'{{OGRN}}'}, адрес: {'{{ADDRESS}}'} (далее — “Оператор”).</p>
                 <p>1.3. Политика применяется ко всем персональным данным, которые Оператор может получить от пользователя при использовании Сайта и при отправке заявок.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">2. Какие данные мы собираем</h2>
               <div className="space-y-2">
                 <p>2.1. При отправке заявки на Сайте пользователь может предоставить:</p>
                 <ul className="list-disc pl-5 space-y-1">
                   <li>номер телефона;</li>
                   <li>адрес электронной почты;</li>
                   <li>(опционально) имя и/или название компании — если поле присутствует в форме.</li>
                 </ul>
                 <p>2.2. Автоматически могут собираться технические данные (при наличии соответствующих инструментов аналитики):</p>
                 <ul className="list-disc pl-5 space-y-1">
                   <li>IP-адрес, тип устройства, браузер, источник перехода, сведения о действиях на Сайте, cookie-файлы.</li>
                 </ul>
                 <p>2.3. Оператор не собирает специальные категории персональных данных (о здоровье, политических взглядах и т.п.).</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">3. Цели обработки</h2>
               <div className="space-y-2">
                 <p>3.1. Персональные данные обрабатываются для:</p>
                 <ul className="list-disc pl-5 space-y-1">
                   <li>связи с пользователем, консультации и подготовки коммерческого предложения;</li>
                   <li>организации демонстрации продукта/пилота;</li>
                   <li>улучшения качества работы Сайта и сервиса (при наличии аналитики);</li>
                   <li>выполнения требований законодательства.</li>
                 </ul>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">4. Правовые основания обработки</h2>
               <div className="space-y-2">
                 <p>4.1. Оператор обрабатывает персональные данные на основании:</p>
                 <ul className="list-disc pl-5 space-y-1">
                   <li>согласия пользователя, предоставленного при отправке формы на Сайте;</li>
                   <li>необходимости исполнения запроса пользователя (обратная связь);</li>
                   <li>законных интересов Оператора (например, развитие продукта), если это не нарушает права пользователя.</li>
                 </ul>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">5. Условия обработки и хранение</h2>
               <div className="space-y-2">
                 <p>5.1. Обработка включает: сбор, запись, систематизацию, хранение, уточнение, использование, передачу (в случаях, указанных ниже), блокирование и удаление.</p>
                 <p>5.2. Срок хранения: до достижения целей обработки либо до отзыва согласия, но не более {'{{RETENTION_TERM}}'} (если иной срок не требуется по закону).</p>
                 <p>5.3. Доступ к данным имеют только уполномоченные лица Оператора.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">6. Передача третьим лицам</h2>
               <div className="space-y-2">
                 <p>6.1. Оператор может привлекать подрядчиков (хостинг, CRM, почтовые сервисы) для обработки данных строго в целях, указанных в Политике.</p>
                 <p>6.2. Подрядчики получают минимально необходимый объем данных и обязаны обеспечивать конфиденциальность и безопасность.</p>
                 <p>6.3. Оператор не продает персональные данные и не передает их третьим лицам для их собственных целей.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">7. Безопасность</h2>
               <div className="space-y-2">
                 <p>7.1. Оператор применяет организационные и технические меры для защиты данных от утраты, несанкционированного доступа и раскрытия.</p>
                 <p>7.2. При выявлении инцидентов Оператор принимает разумные меры для минимизации последствий.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">8. Права пользователя</h2>
               <div className="space-y-2">
                 <p>Пользователь имеет право:</p>
                 <ul className="list-disc pl-5 space-y-1">
                   <li>запросить сведения об обработке данных;</li>
                   <li>потребовать уточнения, блокирования или удаления данных;</li>
                   <li>отозвать согласие на обработку;</li>
                   <li>направить обращение по адресу: {'{{CONTACT_EMAIL}}'}.</li>
                 </ul>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">9. Cookie и аналитика (если используются)</h2>
               <div className="space-y-2">
                 <p>9.1. Сайт может использовать cookie для корректной работы и аналитики.</p>
                 <p>9.2. Пользователь может ограничить использование cookie в настройках браузера.</p>
               </div>
             </section>

             <section>
               <h2 className="text-xl font-bold text-slate-900 mb-3">10. Заключительные положения</h2>
               <div className="space-y-2">
                 <p>10.1. Политика может обновляться. Актуальная версия размещается на странице /privacy.</p>
                 <p>10.2. По вопросам обработки персональных данных: {'{{CONTACT_EMAIL}}'}, Telegram: @Ask_Tab.</p>
               </div>
             </section>
             
             <section className="mt-12 pt-8 border-t border-slate-100 bg-slate-50 p-6 rounded-xl">
               <h3 className="text-lg font-bold text-slate-900 mb-4">Контакты</h3>
               <div className="space-y-1 text-slate-700">
                 <p>Оператор: {'{{LEGAL_NAME}}'}</p>
                 <p>Email: {'{{CONTACT_EMAIL}}'}</p>
                 <p>Telegram: @Ask_Tab</p>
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