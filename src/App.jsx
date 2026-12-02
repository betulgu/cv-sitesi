import { useEffect, useRef, useState } from 'react';

const CERTIFICATIONS = [
  {
    title: 'İş Sağlığı ve Güvenliği (İSG) Eğitimi',
    issuer: 'Burdur Mehmet Akif Ersoy Üniversitesi (Gelişim Portalı)',
    year: '2026',
  },
  {
    title: 'Python Programlama Eğitimi',
    issuer: 'freeCodeCamp',
    year: '2026',
  },
  {
    title: 'Bilgisayar Ağlarına Giriş',
    issuer: 'BTK Akademi',
    year: '2025',
  },
  {
    title: 'Ağ Temelleri',
    issuer: 'BTK Akademi',
    year: '2025',
  },
];

const SKILLS = [
  {
    title: 'Programlama Dilleri',
    description: 'Python, C, C++',
  },
  {
    title: 'Ağ ve Sistem Temelleri',
    description: 'Bilgisayar Ağlarına Giriş, Ağ Temelleri, IP Alt Ağlama ve Temel Ağ Yapılandırması',
  },
  {
    title: 'Ofis ve Dokümantasyon Araçları',
    description: 'Microsoft Excel, Microsoft Word, Microsoft PowerPoint',
  },
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimeoutRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('cv-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    setIsDark(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('cv-theme', nextDark ? 'dark' : 'light');
  };

  const handleCopyText = (text, message) => {
    navigator.clipboard?.writeText(text).catch(() => {
      const tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    });

    setToastMessage(message || 'Panoya kopyalandı');
    setToastVisible(true);

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  };

  return (
    <>
      <nav className="no-print sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 truncate">
              Özgeçmiş / CV
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="theme-toggle"
              type="button"
              onClick={handleToggleTheme}
              aria-label="Karanlık veya aydınlık temaya geç"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500"
              title="Temayı Değiştir"
            >
              {isDark ? (
                <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>
                </svg>
              )}
            </button>

            <button
              onClick={() => window.print()}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-brand-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
              </svg>
              <span>Yazdır / PDF Kaydet</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 print-container">
        <article className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-200/80 dark:border-slate-800 overflow-hidden print-container">
          <header className="print-header bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 text-white p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs font-medium mb-3 print-badge">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                  </svg>
                  <span>Bilgi İşlem &amp; BT Altyapısı</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  FATMA BETÜL GÜNAL
                </h1>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-blue-200">
                  Bulut Bilişim Operatörlüğü Öğrencisi
                </p>
              </div>

              <div className="flex flex-col gap-2.5 text-sm">
                <div className="flex items-center justify-between md:justify-end gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-3.5 py-2 transition-colors">
                  <a href="tel:+905443136951" className="inline-flex items-center gap-2 text-slate-100 hover:text-white font-medium">
                    <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                    <span>0544 313 69 51</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyText('0544 313 69 51', 'Telefon numarası panoya kopyalandı')}
                    className="no-print p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
                    title="Telefon numarasını kopyala"
                    aria-label="Telefon numarasını kopyala"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
                    </svg>
                  </button>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-3.5 py-2 transition-colors">
                  <a href="mailto:fbetulgu@gmail.com" className="inline-flex items-center gap-2 text-slate-100 hover:text-white font-medium">
                    <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    <span>fbetulgu@gmail.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyText('fbetulgu@gmail.com', 'E-posta adresi panoya kopyalandı')}
                    className="no-print p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
                    title="E-posta adresini kopyala"
                    aria-label="E-posta adresini kopyala"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
                    </svg>
                  </button>
                </div>

                <div className="flex items-center md:justify-end gap-2 px-3.5 py-1.5 text-slate-200">
                  <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <span>Dalaman, Muğla</span>
                </div>
              </div>
            </div>
          </header>

          <div className="p-6 sm:p-10 space-y-7 print-body print-section-gap">
            <section aria-labelledby="section-summary">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                </span>
                <h2 id="section-summary" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Özet
                </h2>
              </div>
              <div className="print-card p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Burdur Mehmet Akif Ersoy Üniversitesi Bulut Bilişim Operatörlüğü önlisans programı öğrencisiyim. Temel programlama dilleri, bilgisayar ağları ve ofis yazılımları konusundaki akademik eğitimimi kurum içi gerçek iş süreçleriyle pekiştirmek, teknik destek, sistem ve ağ altyapısı alanlarında katkı sağlamak amacıyla bir bilgi işlem / BT ekibinde görev almayı hedefliyorum.
                </p>
              </div>
            </section>

            <section aria-labelledby="section-education">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
                  </svg>
                </span>
                <h2 id="section-education" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Eğitim Bilgileri
                </h2>
              </div>

              <div className="print-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Burdur Mehmet Akif Ersoy Üniversitesi <span className="font-normal text-slate-500 dark:text-slate-400">— Burdur</span>
                    </h3>
                    <p className="text-sm font-semibold text-brand-600 dark:text-blue-400 mt-0.5">
                      Bulut Bilişim Operatörlüğü (Önlisans)
                    </p>
                  </div>
                  <span className="inline-flex items-center self-start px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-blue-300 border border-brand-100 dark:border-brand-800/60 print-badge shrink-0">
                    2025 – Devam Ediyor (Tahmini Mezuniyet: 2027)
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white">Öne Çıkan Dersler ve Uygulamalar:</span>
                    {' '}Programlama Temelleri (C, C++, Python), Bilgisayar Ağları ve IP Alt Ağlama, İşletim Sistemleri, Veritabanı Yönetimi, Bulut Bilişim Altyapıları.
                  </p>
                </div>
              </div>
            </section>

            <section aria-labelledby="section-skills">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                  </svg>
                </span>
                <h2 id="section-skills" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Teknik Beceriler
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 print-grid-2">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.title}
                    className="print-card p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40"
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">{skill.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{skill.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="section-projects">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </span>
                <h2 id="section-projects" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Projeler ve Uygulama Çalışmaları
                </h2>
              </div>

              <div className="print-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Malzeme Tabanlı Yemek Öneri ve Tarif Konsol Uygulaması
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 print-badge">
                    C
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Kullanıcının elinde bulunan malzemelere göre uygun yemek önerileri sunan; seçilen yemeğin tüm malzemelerini, hazırlanış tarifini ve porsiyon/kişi sayısı bilgilerini listeleyen etkileşimli bir konsol uygulaması geliştirildi.
                </p>
              </div>
            </section>

            <section aria-labelledby="section-certs">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </span>
                <h2 id="section-certs" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Sertifikalar ve Eğitimler
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 print-grid-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={`${cert.title}-${cert.year}`}
                    className="print-card p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-start justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">{cert.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="text-xs font-semibold text-brand-600 dark:text-blue-400 shrink-0">{cert.year}</span>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="section-language">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path>
                  </svg>
                </span>
                <h2 id="section-language" className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Yabancı Dil
                </h2>
              </div>

              <div className="print-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white">İngilizce:</span>
                  {' '}A2 (Temel Seviye — Teknik doküman okuma ve anlama)
                </div>
                <span className="inline-flex items-center self-start sm:self-auto px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-blue-300 border border-brand-100 dark:border-brand-800/60 print-badge">
                  A2
                </span>
              </div>
            </section>
          </div>
        </article>
      </main>

      <div
        id="toast"
        role="status"
        aria-live="polite"
        className={`${
          toastVisible ? '' : 'hidden'
        } no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-medium shadow-lg toast-enter`}
      >
        {toastMessage || 'Kopyalandı'}
      </div>
    </>
  );
}