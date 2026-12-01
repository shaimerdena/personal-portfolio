# Personal Portfolio Website

A single-page personal portfolio for an Information Systems student. Minimalist editorial design, fully trilingual (Kazakh, Russian, English), static hosting ready.

## Features

- Single-page layout with sections: Home, About, Education, Projects, Learning & Skills, Beyond Technology, Future Plans, Contact, Footer
- Full Kazakh / Russian / English translation with a working language switcher
- Language choice remembered in `localStorage`
- Responsive: desktop, tablet, and mobile (compact mobile menu)
- Semantic HTML, keyboard navigation, visible focus states, reduced-motion support
- Static build — deployable to any static host (e.g. InfinityFree) via the `dist/` folder after `npm run build`

## Getting started

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

## Editing content

All text lives in three files, one per language:

- `src/i18n/kk.ts` — Kazakh
- `src/i18n/ru.ts` — Russian
- `src/i18n/en.ts` — English (also defines the shape the other two follow)

Replace the placeholder values (name, biography, projects, skills, contact links) with real content in each language file. Projects support an optional external `link`; leave it empty to hide the link. If you add or remove an entry in one language, mirror the change in the other two so the switcher stays consistent.

Contact details are placeholders — update them with public contact information only; do not publish private data.
