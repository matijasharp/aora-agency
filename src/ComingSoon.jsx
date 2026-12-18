import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Privremena stranica „uskoro” (prosinac 2026.). Puna stranica ostaje u App.jsx
// i vraća se tako da main.jsx opet renderira <App />.
const EMAIL = 'hello@aoraagency.com';

export default function ComingSoon() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = (i18n.resolvedLanguage || 'en').slice(0, 2);
  }, [i18n.resolvedLanguage]);

  return (
    <main className="coming-soon relative min-h-[100dvh] w-full overflow-hidden bg-primary text-background flex flex-col items-center justify-center px-6 py-16 text-center">
      <div aria-hidden="true" className="coming-soon-grid absolute inset-0" />
      <div aria-hidden="true" className="coming-soon-glow absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center gap-10 max-w-3xl">
        <p className="font-data text-xs uppercase tracking-[0.25em] text-background/70 flex items-center gap-3">
          <span className="coming-soon-dot w-1.5 h-1.5 rounded-full bg-accent" />
          {t('coming_soon.label')}
        </p>

        <h1 className="flex flex-col items-center gap-3">
          <span className="font-heading font-bold tracking-tight text-5xl sm:text-7xl md:text-8xl leading-none">
            <span className="text-accent">A</span>or<span className="text-accent">AA</span>gency
          </span>
          <span className="sr-only"> – </span>
          <span className="font-drama italic text-accent text-2xl sm:text-3xl md:text-4xl leading-snug text-balance">
            {t('coming_soon.line')}
          </span>
        </h1>

        <p className="font-heading text-base sm:text-lg text-background/80">
          {t('coming_soon.contact')}{' '}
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
