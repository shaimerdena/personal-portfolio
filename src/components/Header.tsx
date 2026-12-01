import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { languages } from '@/i18n/types';
import type { LanguageCode } from '@/i18n/types';

const sectionIds = [
  'home',
  'about',
  'education',
  'achievements',
  'projects',
  'skills',
  'beyond',
  'plans',
  'contact',
] as const;

export function Header() {
  const { lang, t, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = sectionIds.map((id) => ({
    id,
    label:
      id === 'home'
        ? t.nav.home
        : id === 'achievements'
          ? t.sections.achievements
          : t.sections[id as keyof typeof t.sections],
  }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-stone-200 bg-stone-50/95 backdrop-blur'
          : 'border-transparent bg-stone-50'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <a
          href="#home"
          className="text-sm font-semibold tracking-tight text-stone-900 transition-colors hover:text-teal-700"
        >
          {t.hero.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-4 xl:gap-5 lg:flex">
          {navItems.slice(1).map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap text-[13px] text-stone-600 transition-colors hover:text-stone-900"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.a11y.languageSwitcher}
            className="flex items-center rounded-full border border-stone-200 p-0.5"
          >
            {languages.map(({ code, shortLabel, name }) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                title={name}
                onClick={() => setLang(code as LanguageCode)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  lang === code
                    ? 'bg-stone-900 text-stone-50'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-stone-200 bg-stone-50 px-6 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-stone-100 py-3 text-[15px] text-stone-700 transition-colors hover:text-stone-900"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
