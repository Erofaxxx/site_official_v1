import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { ModalProps, FormStatus } from '../types';

// URL API для отправки заявок (настройте для продакшена)
const API_URL = import.meta.env.PROD
  ? 'https://asktab.ru/api/submit.php'
  : '/api/submit.php';

// Получение UTM параметров из URL
const getUtmParams = () => {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
  };
};

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    consent?: string;
    server?: string;
  }>({});

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStatus(FormStatus.IDLE);
      setName('');
      setEmail('');
      setPhone('');
      setConsent(false);
      setMarketingConsent(false);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: typeof errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+\d\s\-\(\)]{7,20}$/;

    if (name && name.length > 100) {
      newErrors.name = 'Имя не должно превышать 100 символов';
    }
    if (!email || !emailRegex.test(email)) {
      newErrors.email = 'Введите корректный Email';
    }
    if (!phone || !phoneRegex.test(phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }
    if (!consent) {
      newErrors.consent = 'Необходимо согласие на обработку персональных данных';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus(FormStatus.SUBMITTING);
    setErrors({});

    try {
      const utmParams = getUtmParams();

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          consent: consent,
          marketing_consent: marketingConsent,
          ...utmParams,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus(FormStatus.SUCCESS);
      } else {
        setStatus(FormStatus.ERROR);
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ server: data.error || 'Произошла ошибка. Попробуйте позже.' });
        }
      }
    } catch (error) {
      setStatus(FormStatus.ERROR);
      setErrors({ server: 'Ошибка соединения. Проверьте интернет и попробуйте снова.' });
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    if (onNavigate) {
      onNavigate('/privacy');
    }
  };

  const handleRetry = () => {
    setStatus(FormStatus.IDLE);
    setErrors({});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 transform transition-all scale-100 opacity-100 max-h-[90vh] overflow-y-auto">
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

            {errors.server && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{errors.server}</p>
                {status === FormStatus.ERROR && (
                  <button
                    onClick={handleRetry}
                    className="mt-2 text-sm text-red-700 underline hover:no-underline"
                  >
                    Попробовать снова
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Имя <span className="text-slate-400 font-normal">(необязательно)</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-indigo-500'} focus:ring-2 focus:ring-indigo-200 outline-none transition-all`}
                  placeholder="Как к вам обращаться?"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-indigo-500'} focus:ring-2 focus:ring-indigo-200 outline-none transition-all`}
                  placeholder="name@company.com"
                  required
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Телефон *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-indigo-500'} focus:ring-2 focus:ring-indigo-200 outline-none transition-all`}
                  placeholder="+7 999 000-00-00"
                  required
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>

              {/* Обязательное согласие на обработку ПД (152-ФЗ) */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="consent" className="text-slate-600">
                      Я даю согласие на обработку моих персональных данных в соответствии с{' '}
                      <a
                        href="/privacy"
                        onClick={handlePrivacyClick}
                        className="text-indigo-600 hover:underline"
                      >
                        Политикой конфиденциальности
                      </a>
                      {' '}и{' '}
                      <a
                        href="https://www.consultant.ru/document/cons_doc_LAW_61801/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        ФЗ-152 «О персональных данных»
                      </a>
                      . *
                    </label>
                    {errors.consent && <p className="text-xs text-red-500 mt-1">{errors.consent}</p>}
                  </div>
                </div>

                {/* Опциональное согласие на рекламу */}
                <div className="flex items-start mt-3">
                  <div className="flex items-center h-5">
                    <input
                      id="marketing_consent"
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="marketing_consent" className="text-slate-500">
                      Я согласен получать информационные и рекламные материалы
                    </label>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-2">
                * Обязательные поля. Ваши данные защищены и не передаются третьим лицам.
              </p>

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
                  'Отправить заявку'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
