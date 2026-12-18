import { useEffect, useState } from 'react';

// Privremena stranica „uskoro” (prosinac 2026.). Puna stranica ostaje u App.jsx
// i vraća se tako da main.jsx opet uvozi './i18n/index.js' i renderira <App />.
// Tekstovi su ovdje, a ne u i18n/locales, da u paket ne ulaze stari tekstovi i cijene.
const EMAIL = 'hello@aoraagency.com';

const TEXT = {
  hr: { label: 'Uskoro', line: 'Gradimo novu stranicu.', contact: 'Pišite nam na' },
  en: { label: 'Coming soon', line: "We're building our new website.", contact: 'Write to us at' },
  de: { label: 'Demnächst', line: 'Wir bauen unsere neue Website.', contact: 'Schreiben Sie uns an' },
};

function detectLanguage() {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  for (const l of langs) {
    const code = String(l).slice(0, 2).toLowerCase();
    if (TEXT[code]) return code;
  }
  return 'en';
}

export default function ComingSoon() {
  const [lang] = useState(detectLanguage);
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <main className="coming-soon relative min-h-[100dvh] w-full overflow-hidden bg-primary text-background flex flex-col items-center justify-center px-6 py-16 text-center">
      <div aria-hidden="true" className="coming-soon-grid absolute inset-0" />
      <div aria-hidden="true" className="coming-soon-glow absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center gap-10 max-w-3xl">
        <p className="font-data text-xs uppercase tracking-[0.25em] text-background/70 flex items-center gap-3">
          <span className="coming-soon-dot w-1.5 h-1.5 rounded-full bg-accent" />
          {t.label}
        </p>

        <h1 className="flex flex-col items-center gap-3">
          <span className="font-heading font-bold tracking-tight text-5xl sm:text-7xl md:text-8xl leading-none">
            <span className="text-accent">A</span>or<span className="text-accent">AA</span>gency
          </span>
          <span className="sr-only"> – </span>
          <span className="font-drama italic text-accent text-2xl sm:text-3xl md:text-4xl leading-snug text-balance">
            {t.line}
          </span>
        </h1>

        <p className="font-heading text-base sm:text-lg text-background/80">
          {t.contact}{' '}
          <a
            href={`mailto:${EMAIL}`}
            className="text-background underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
          >
            {EMAIL}
          </a>
        </p>
      </div>
    </main>
  );
}
