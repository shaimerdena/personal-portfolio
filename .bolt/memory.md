# Project memory

## Product intent & audience

- Personal portfolio website for an Information Systems student.
- Modern, minimalist, responsive single-page site to showcase education, projects, and background.
- Multilingual: Kazakh (KZ), Russian (RU), English (EN).

## Brand personality & voice

- Minimalist and modern; production-worthy presentation.
- Clean, professional personal branding suitable for a student portfolio.

## Visual design & UX direction

- Single-page layout with fixed/sticky header navigation.
- Sections: Home/Hero (contains About block), Education, Projects, and likely Contact.
- Smooth-scroll anchor navigation; section targets use scroll offset spacing so fixed header does not cover headings.
- Responsive: desktop nav plus mobile menu; both share the same anchor links.
- Icons via lucide-react; styling via Tailwind CSS.
- Components centralized in `src/components/` (e.g., `Sections.tsx` holds section components).

## Decisions, constraints & rationale

- `.bolt/prompt` is authoritative for global instructions (JSX + Tailwind + lucide-react, `@/` alias, production-quality design). Not restated here.
- About content lives inside the Hero/Home section as a single block rather than as a separate section; `id="about"` applied to that existing block to fix broken nav without duplication or redesign.
- Navigation links are generated from a shared list; labels are translated but anchors are language-independent.
- Prefer minimal, surgical changes; avoid modifying unrelated components, translations, styles, or sections.
- Issue #1 (broken About navigation) resolved; no other code-review issues to be implemented yet.

## Open questions & assumptions

- Assuming a translations/i18n mechanism exists for KZ/RU/EN label text; structure and location of translation files not yet inspected.
- Remaining code-review issues (beyond #1) may exist and are unresolved.
- Full section inventory (e.g., Contact, Skills) and exact file structure beyond `Sections.tsx` not fully mapped.