import React, { createContext, useContext, useState, useEffect } from 'react';
import { TRANSLATIONS, LANGUAGES } from '../i18n/translations';

const LanguageContext = createContext();

const SEO_BY_LANG = {
  id: {
    title: 'PT. AUBE TERA INDONESIA — Jasa Pembuatan Website, Aplikasi Mobile & Solusi AI',
    description:
      'PT. AUBE TERA INDONESIA adalah perusahaan IT Solution & Software Development terpercaya di Tangerang, Indonesia. Melayani jasa pembuatan website, aplikasi mobile Android & iOS, web app, sistem ERP/CRM, dan integrasi AI.',
  },
  en: {
    title: 'PT. AUBE TERA INDONESIA — Website, Mobile App & AI Software Development Partner',
    description:
      'PT. AUBE TERA INDONESIA is a trusted IT Solution & Software Development company in Indonesia offering custom websites, Android & iOS mobile apps, ERP/CRM systems, and AI integration.',
  },
  vi: {
    title: 'PT. AUBE TERA INDONESIA — Phát triển Website, Ứng dụng Di động & Giải pháp AI',
    description:
      'PT. AUBE TERA INDONESIA cung cấp dịch vụ phát triển website, ứng dụng di động Android & iOS, phần mềm theo yêu cầu, hệ thống ERP/CRM và tích hợp AI.',
  },
  ja: {
    title: 'PT. AUBE TERA INDONESIA — Webサイト・モバイルアプリ・AI開発パートナー',
    description:
      'PT. AUBE TERA INDONESIAは、Webサイト制作、iOS/Androidアプリ開発、業務システム(ERP/CRM)、AIソリューション統合を提供するIT開発パートナーです。',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('aubetera_lang');
    return saved && TRANSLATIONS[saved] ? saved : 'id';
  });

  useEffect(() => {
    localStorage.setItem('aubetera_lang', language);
    document.documentElement.lang = language;

    const seo = SEO_BY_LANG[language] || SEO_BY_LANG.id;
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [language]);

  const t = (path) => {
    const keys = path.split('.');
    let current = TRANSLATIONS[language] || TRANSLATIONS['id'];
    
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        // Fallback to Indonesian
        let fallback = TRANSLATIONS['id'];
        for (const fk of keys) {
          if (fallback && fallback[fk] !== undefined) {
            fallback = fallback[fk];
          } else {
            return path;
          }
        }
        return fallback;
      }
    }
    return current;
  };

  const currentLangObj = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLangObj, LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
