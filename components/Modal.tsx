import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { ModalProps, FormStatus } from '../types';

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [errors, setErrors] = useState<{ email?: string; phone?: string; agreed?: string }>({});

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStatus(FormStatus.IDLE);
      setEmail('');
      setPhone('');
      setAgreed(false);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: { email?: string; phone?: string; agreed?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+\d]+$/;

    if (!email || !emailRegex.test(email)) {
      newErrors.email = 'Введите корректный Email';
    }
    if (!phone || !phoneRegex.test(phone)) {
      newErrors.phone = 'Телефон должен содержать только цифры и знак +';
    }
    if (!agreed) {
      newErrors.agreed = 'Подтвердите согласие';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus(FormStatus.SUBMITTING);

    // Simulate API call
    setTimeout(() => {
      setStatus(FormStatus.SUCCESS);
    }, 1500);
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    if (onNavigate) {
      onNavigate('/privacy');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 transform transition-all scale-100 opacity-100">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        {status === FormStatus.SUCCESS ? (
          <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Заявка принята!</h3>
            <p className="text-slate-600">Спасибо! Мы свяжемся с вами в ближайшее время для обсуждения проекта.</p>
            <button 
              onClick={onClose}
              className="mt-6 px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-medium rounded-lg transition-colors"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Обсудить проект</h2>
              <p className="text-slate-500 mt-2 text-sm">Оставьте контакты, и мы поможем снизить CPS.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-indigo-500'} focus:ring-2 focus:ring-indigo-200 outline-none transition-all`}
                  placeholder="name@company.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-indigo-500'} focus:ring-2 focus:ring-indigo-200 outline-none transition-all`}
                  placeholder="+7 999 000-00-00"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>

              <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                  <input
                    id="agreed"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="agreed" className="text-slate-500">
                    Я согласен с <a href="/privacy" onClick={handlePrivacyClick} className="text-indigo-600 hover:underline">политикой конфиденциальности</a>
                  </label>
                  {errors.agreed && <p className="text-xs text-red-500 mt-1">{errors.agreed}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === FormStatus.SUBMITTING}
                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === FormStatus.SUBMITTING ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                    Отправка...
                  </>
                ) : (
                  'Отправить'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};