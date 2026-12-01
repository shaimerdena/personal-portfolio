import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  Achievements,
  Beyond,
  Contact,
  Education,
  Hero,
  Plans,
  Projects,
  Skills,
} from '@/components/Sections';
import { LanguageProvider } from '@/i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-sm focus:text-stone-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="mx-auto max-w-5xl space-y-24 px-6 sm:px-8 sm:space-y-32">
          <Hero />
          <Education />
          <Achievements />
          <Projects />
          <Skills />
          <Beyond />
          <Plans />
          <Contact />
        </main>
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
}
