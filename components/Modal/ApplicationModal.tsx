'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  language?: 'en' | 'ru';
  variant?: 'default' | 'business' | 'procurement' | 'ai' | 'vpn';
}

export default function ApplicationModal({
  isOpen,
  onClose,
  source = 'unknown',
  language = 'en',
  variant = 'default',
}: ApplicationModalProps) {
  const copy = {
    default: {
      en: {
        badge: 'Launch request',
        title: 'Get started with',
        highlight: 'Tech Catalyst',
        subtitle: 'Request an account and tell us what you want to build.',
        name: 'Name *',
        company: 'Company',
        email: 'Email *',
        useCase: 'Use case',
        placeholder: {
          name: 'John',
          company: 'Example Inc.',
          email: 'john@example.com',
          useCase: 'Describe the product, expected traffic, target models or procurement constraints.',
        },
        requireCompany: false,
      },
      ru: {
        badge: 'Запрос доступа',
        title: 'Начните работу с',
        highlight: 'ТехКаталист',
        subtitle: 'Запросите бесплатный аккаунт и коротко опишите ваш сценарий использования.',
        name: 'Имя *',
        company: 'Компания',
        email: 'Эл. почта *',
        useCase: 'Сценарий использования',
        placeholder: {
          name: 'Иван',
          company: 'ООО Пример',
          email: 'ivan@example.com',
          useCase: 'Опишите продукт, ожидаемую нагрузку, интересующие модели или требования закупки.',
        },
        requireCompany: false,
      },
    },
    business: {
      en: {
        badge: 'Business request',
        title: 'Discuss your task with',
        highlight: 'TechCatalyst',
        subtitle: 'Tell us which product, users and target result you need. We will suggest the next working step.',
        name: 'Name *',
        company: 'Company *',
        email: 'Email *',
        useCase: 'Task *',
        placeholder: {
          name: 'John',
          company: 'Example Inc.',
          email: 'john@example.com',
          useCase: 'Software procurement, AI integration, developer workstation security or corporate VPN.',
        },
        requireCompany: true,
      },
      ru: {
        badge: 'Корпоративный запрос',
        title: 'Обсудить задачу с',
        highlight: 'TechCatalyst',
        subtitle: 'Укажите продукт, число пользователей и желаемый результат. Предложим следующий рабочий шаг.',
        name: 'Имя *',
        company: 'Компания *',
        email: 'Эл. почта *',
        useCase: 'Задача *',
        placeholder: {
          name: 'Иван',
          company: 'ООО «Компания»',
          email: 'ivan@company.ru',
          useCase: 'Поставка ПО, интеграция ИИ, безопасное рабочее место разработчика или корпоративный VPN.',
        },
        requireCompany: true,
      },
    },
    procurement: {
      en: {
        badge: 'Procurement request',
        title: 'Foreign software',
        highlight: 'procurement',
        subtitle:
          'Tell us which software you need, the license volume, timing and document requirements. We will prepare a procurement route and commercial estimate.',
        name: 'Name *',
        company: 'Company *',
        email: 'Email *',
        useCase: 'Software and requirements *',
        placeholder: {
          name: 'John',
          company: 'Example Inc.',
          email: 'john@example.com',
          useCase:
            'For example: OpenAI / Claude / Microsoft 365 / Adobe, number of licenses, renewal date, contract or closing document requirements.',
        },
        requireCompany: true,
      },
      ru: {
        badge: 'Запрос на закупку',
        title: 'Закупка зарубежного ПО',
        highlight: 'ТехКаталист',
        subtitle:
          'Опишите нужное ПО, объём лицензий, срок и требования к документам. Мы подготовим маршрут закупки и коммерческий расчёт.',
        name: 'Имя *',
        company: 'Компания *',
        email: 'Эл. почта *',
        useCase: 'Какое ПО и какие требования *',
        placeholder: {
          name: 'Иван',
          company: 'ООО Пример',
          email: 'ivan@example.com',
          useCase:
            'Например: OpenAI / Claude / Microsoft 365 / Adobe, число лицензий, дата продления, требования к договору и закрывающим документам.',
        },
        requireCompany: true,
      },
    },
    ai: {
      en: {
        badge: 'AI delivery and integration',
        title: 'Build an AI scope with',
        highlight: 'TechCatalyst',
        subtitle: 'Describe users, target systems, providers and the business result you need.',
        name: 'Name *',
        company: 'Company *',
        email: 'Email *',
        useCase: 'AI task *',
        placeholder: {
          name: 'John',
          company: 'Example Inc.',
          email: 'john@example.com',
          useCase: 'For example: 50 users, unified API, provider routing, limits and integration with an internal product.',
        },
        requireCompany: true,
      },
      ru: {
        badge: 'Поставка и интеграция ИИ',
        title: 'Собрать контур ИИ с',
        highlight: 'TechCatalyst',
        subtitle: 'Опишите пользователей, целевые системы, поставщиков и бизнес-результат.',
        name: 'Имя *',
        company: 'Компания *',
        email: 'Эл. почта *',
        useCase: 'Задача ИИ *',
        placeholder: {
          name: 'Иван',
          company: 'ООО «Компания»',
          email: 'ivan@company.ru',
          useCase: 'Например: 50 пользователей, единый программный интерфейс, маршрутизация, лимиты и интеграция с внутренним продуктом.',
        },
        requireCompany: true,
      },
    },
    vpn: {
      en: {
        badge: 'Corporate VPN',
        title: 'Select a VPN scope with',
        highlight: 'TechCatalyst',
        subtitle: 'Tell us the user count, devices, locations, egress IP and administration model.',
        name: 'Name *',
        company: 'Company *',
        email: 'Email *',
        useCase: 'VPN requirements *',
        placeholder: {
          name: 'John',
          company: 'Example Inc.',
          email: 'john@example.com',
          useCase: 'For example: 80 users, managed VPN, dedicated egress IP, macOS and Windows.',
        },
        requireCompany: true,
      },
      ru: {
        badge: 'Корпоративный VPN',
        title: 'Подобрать VPN-контур с',
        highlight: 'TechCatalyst',
        subtitle: 'Укажите число пользователей, устройства, географию, выходной IP-адрес и модель администрирования.',
        name: 'Имя *',
        company: 'Компания *',
        email: 'Эл. почта *',
        useCase: 'Требования к VPN *',
        placeholder: {
          name: 'Иван',
          company: 'ООО «Компания»',
          email: 'ivan@company.ru',
          useCase: 'Например: 80 пользователей, управляемый VPN, выделенный выходной IP-адрес, macOS и Windows.',
        },
        requireCompany: true,
      },
    },
  };

  const translations = copy[variant][language];
  const [formData, setFormData] = useState({
    firstName: '',
    company: '',
    email: '',
    mvpDescription: '',
  });
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || new FormData(form).get('consent') !== '2026-12-15') return;
    const message = [
      language === 'ru' ? 'Даю согласие на обработку данных для ответа на заявку.' : 'I consent to data processing for this enquiry.',
      'https://techcatalyst.ru/consent (2026-12-15)',
      source, formData.firstName, formData.company, formData.email, formData.mvpDescription,
    ].join('\n');
    window.location.href = 'mailto:info@2rm.ru?subject=' + encodeURIComponent('TechCatalyst / ' + variant)
      + '&body=' + encodeURIComponent(message);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans" style={{ fontFeatureSettings: '"ss03"' }}>
      <div className="absolute inset-0 bg-[rgba(28,29,31,.42)] backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative max-h-[90dvh] overflow-y-auto w-full max-w-[560px] rounded-[8px] border border-[#e4e8f4] bg-white p-6 sm:p-7"
        style={{
          boxShadow: 'rgba(28, 40, 64, 0.1) 0px 2px 3px -2px, rgba(28, 40, 64, 0.04) 0px 4px 6px -2px',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex rounded-[10px] border border-[#ccd5ea] bg-white p-2 text-[#565e78] transition-colors hover:bg-[#eef1f8] hover:text-[#0d1326]"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 pr-10">
          <div className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-[#4c6bff]">{translations.badge}</div>
          <h3
            className="text-[28px] font-medium leading-[1.23] tracking-[-0.42px] text-[#0d1326]"
            style={{ fontFeatureSettings: '"ss03"' }}
          >
            {translations.title} <span>{translations.highlight}</span>
          </h3>
          <p className="mt-3 text-[14px] leading-[1.43] tracking-[-0.14px] text-[#565e78]">{translations.subtitle}</p>
        </div>

        <form method="post" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="firstName" className="mb-1.5 block text-[14px] font-medium text-[#0d1326]">
              {translations.name}
            </label>
            <input
              type="text" maxLength={80}
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full rounded-[7px] border border-[#ccd5ea] bg-white px-3 py-3 text-[14px] text-[#0d1326] outline-none transition-colors focus:border-[#94a8ff] focus:ring-0"
              placeholder={translations.placeholder.name}
            />
          </div>

          <div>
            <label htmlFor="company" className="mb-1.5 block text-[14px] font-medium text-[#0d1326]">
              {translations.company}
            </label>
            <input
              type="text" maxLength={80}
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required={translations.requireCompany}
              className="w-full rounded-[7px] border border-[#ccd5ea] bg-white px-3 py-3 text-[14px] text-[#0d1326] outline-none transition-colors focus:border-[#94a8ff] focus:ring-0"
              placeholder={translations.placeholder.company}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-[14px] font-medium text-[#0d1326]">
              {translations.email}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-[7px] border border-[#ccd5ea] bg-white px-3 py-3 text-[14px] text-[#0d1326] outline-none transition-colors focus:border-[#94a8ff] focus:ring-0"
              placeholder={translations.placeholder.email}
            />
          </div>


          <div>
            <label htmlFor="mvpDescription" className="mb-1.5 block text-[14px] font-medium text-[#0d1326]">
              {translations.useCase}
            </label>
            <textarea
              id="mvpDescription"
              name="mvpDescription"
              value={formData.mvpDescription}
              onChange={handleChange}
              rows={4} maxLength={350}
              required={variant === 'procurement'}
              className="w-full resize-none rounded-[7px] border border-[#ccd5ea] bg-white px-3 py-3 text-[14px] text-[#0d1326] outline-none transition-colors focus:border-[#94a8ff] focus:ring-0"
              placeholder={translations.placeholder.useCase}
            />
          </div>

          {language === 'ru' ? (
            <div style={{ fontSize: 14, lineHeight: 1.55, gridColumn: "1 / -1" }}>
              <label>
                <input type="checkbox" name="consent" value="2026-12-15" required style={{ width: 18, height: 18, verticalAlign: "middle" }} />{" "}
                Даю ООО «Техкаталист» согласие на обработку моих данных для ответа на заявку.
              </label>
              <div style={{ textDecoration: "underline" }}>
                <a target="_blank" rel="noopener noreferrer" href="/consent">Текст согласия</a> · <a target="_blank" rel="noopener noreferrer" href="/privacy">Политика конфиденциальности</a> · <a target="_blank" rel="noopener noreferrer" href="/access">Правила доступа</a>
              </div>
              Проверьте и отправьте письмо в своей почтовой программе.
            </div>
          ) : (
            <div style={{ fontSize: 14, lineHeight: 1.55, gridColumn: "1 / -1" }}>
              <label>
                <input type="checkbox" name="consent" value="2026-12-15" required style={{ width: 18, height: 18, verticalAlign: "middle" }} />{" "}
                I consent to Techcatalyst LLC processing my data to respond to my enquiry.
              </label>
              <div style={{ textDecoration: "underline" }}>
                <a target="_blank" rel="noopener noreferrer" href="/consent">Consent terms</a> · <a target="_blank" rel="noopener noreferrer" href="/privacy">Privacy policy</a> · <a target="_blank" rel="noopener noreferrer" href="/access">Data access</a>
              </div>
              Review and send the draft in your email app.
            </div>
          )}
          <button type="submit" className="w-full rounded-[10px] bg-[#0d1326] px-4 py-3 text-sm font-medium text-white">
            {language === 'ru' ? 'Подготовить письмо' : 'Prepare email'}
          </button>
          <p className="text-sm">
            {language === 'ru' ? 'Если почта не открылась, напишите на ' : 'If your email app did not open, write to '}
            <a href="mailto:info@2rm.ru">info@2rm.ru</a>
          </p>
        </form>
      </div>
    </div>
  );
}
