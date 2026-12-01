import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const sectionIds = ['about', 'education', 'achievements', 'projects', 'skills', 'beyond', 'plans', 'contact'] as const;

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-28 border-t border-stone-200 pb-12 pt-10 sm:mt-36">
      <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-tight text-stone-900">{t.hero.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-500">
            {t.footer.tagline}
          </p>
        </div>

        <nav aria-label={t.footer.navLabel} className="sm:text-right">
          <h2 className="text-xs uppercase tracking-[0.14em] text-stone-400">
            {t.footer.navLabel}
          </h2>
          <ul className="mt-3 space-y-1.5">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm text-stone-600 transition-colors hover:text-stone-900"
                >
                  {t.sections[id as keyof typeof t.sections]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-12 flex items-center justify-between border-t border-stone-100 pt-6">
        <p className="text-xs text-stone-400">
          © {year} {t.hero.name}. {t.footer.copyright}
        </p>
        <a
          href="#home"
          aria-label={t.footer.topLabel}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition-colors hover:border-stone-900 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
