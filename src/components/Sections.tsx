import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" aria-labelledby="home-heading" className="scroll-mt-20 pt-28 sm:pt-36">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">
        {t.hero.role}
      </p>
      <h1
        id="home-heading"
        className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-5xl"
      >
        {t.hero.name}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600">
        {t.hero.intro}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="inline-flex items-center rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {t.hero.viewProjects}
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {t.hero.getInTouch}
        </a>
      </div>

      <div id="about" className="mt-16 scroll-mt-20 border-t border-stone-200 pt-12 sm:mt-24">
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">
          {t.hero.aboutTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-stone-600">
          {t.hero.aboutText}
        </p>
      </div>
    </section>
  );
}

export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-sm font-medium uppercase tracking-[0.18em] text-stone-600"
    >
      {children}
    </h2>
  );
}

export function Education() {
  const { t } = useLanguage();
  const entries = [
    { label: t.education.universityLabel, title: t.education.university, detail: t.education.universityDetail },
    { label: t.education.majorLabel, title: t.education.major, detail: t.education.majorDetail },
    { label: t.education.schoolLabel, title: t.education.school, detail: t.education.schoolDetail },
  ];

  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-20">
      <SectionHeading id="education-heading">{t.sections.education}</SectionHeading>
      <dl className="mt-8 grid gap-10 sm:grid-cols-3">
        {entries.map(({ label, title, detail }) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-[0.14em] text-stone-600">{label}</dt>
            <dd className="mt-2">
              <p className="text-base font-medium text-stone-900">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{detail}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Achievements() {
  const { t } = useLanguage();

  if (t.achievements.items.length === 0) {
    return (
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="scroll-mt-20"
      >
        <SectionHeading id="achievements-heading">{t.sections.achievements}</SectionHeading>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
          {t.achievements.description}
        </p>
      </section>
    );
  }

  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="scroll-mt-20">
      <SectionHeading id="achievements-heading">{t.sections.achievements}</SectionHeading>
      <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {t.achievements.items.map((achievement, i) => (
          <li key={`${achievement.title}-${i}`} className="border-t border-stone-200 pt-5">
            <p className="text-xs uppercase tracking-[0.14em] text-stone-600">
              {achievement.year}
            </p>
            <h3 className="mt-2 text-base font-medium text-stone-900">{achievement.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              {achievement.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20">
      <SectionHeading id="projects-heading">{t.sections.projects}</SectionHeading>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
        {t.projects.description}
      </p>
      <ul className="mt-10 divide-y divide-stone-200 border-t border-stone-200">
        {t.projects.items.map((project) => (
          <li key={project.title} className="group py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-lg font-medium tracking-tight text-stone-900 transition-colors group-hover:text-teal-700">
                  {project.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
                  {project.description}
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.14em] text-stone-600">
                  {t.projects.techLabel}
                  <span className="ml-2 font-normal normal-case tracking-normal text-stone-600">
                    {project.tech.join(' · ')}
                  </span>
                </p>
              </div>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-teal-700 transition-colors hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {t.projects.viewLabel}
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="sr-only">{project.title}</span>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Skills() {
  const { t } = useLanguage();
  const groups = [
    { label: t.skills.technicalLabel, items: t.skills.technical },
    { label: t.skills.completedLabel, items: t.skills.completed },
    { label: t.skills.studyingLabel, items: t.skills.studying },
  ];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20">
      <SectionHeading id="skills-heading">{t.sections.skills}</SectionHeading>
      <div className="mt-8 space-y-10">
        {groups.map(({ label, items }) => (
          <div key={label}>
            <h3 className="text-xs uppercase tracking-[0.14em] text-stone-600">{label}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item, i) => (
                <li
                  key={`${item}-${i}`}
                  className="rounded-full border border-stone-200 px-3.5 py-1.5 text-sm text-stone-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Beyond() {
  const { t } = useLanguage();

  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="scroll-mt-20">
      <SectionHeading id="beyond-heading">{t.sections.beyond}</SectionHeading>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
        {t.beyond.description}
      </p>
      <ul className="mt-8 grid gap-8 sm:grid-cols-3">
        {t.beyond.items.map(({ title, description }) => (
          <li key={title} className="border-t border-stone-200 pt-5">
            <h3 className="text-base font-medium text-stone-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Plans() {
  const { t } = useLanguage();
  const groups = [
    { label: t.plans.academicLabel, items: t.plans.academic },
    { label: t.plans.professionalLabel, items: t.plans.professional },
    { label: t.plans.personalLabel, items: t.plans.personal },
  ];

  return (
    <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-20">
      <SectionHeading id="plans-heading">{t.sections.plans}</SectionHeading>
      <div className="mt-8 grid gap-10 sm:grid-cols-3">
        {groups.map(({ label, items }) => (
          <div key={label} className="border-t border-stone-200 pt-5">
            <h3 className="text-xs uppercase tracking-[0.14em] text-stone-600">{label}</h3>
            <ul className="mt-3 space-y-2">
              {items.map((item, i) => (
                <li key={`${item}-${i}`} className="text-[15px] leading-relaxed text-stone-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
      <SectionHeading id="contact-heading">{t.sections.contact}</SectionHeading>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
        {t.contact.description}
      </p>
      <div className="mt-8 space-y-6">
        <div>
          <h3 className="text-xs uppercase tracking-[0.14em] text-stone-600">
            {t.contact.emailLabel}
          </h3>
          <a
            href={`mailto:${t.contact.email}`}
            className="mt-2 inline-block text-base font-medium text-teal-700 underline decoration-stone-300 decoration-1 underline-offset-4 transition-colors hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {t.contact.email}
          </a>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.14em] text-stone-600">
            {t.contact.linksLabel}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {t.contact.links.map(({ label, url }) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 transition-colors hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
