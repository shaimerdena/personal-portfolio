# AGENTS.md

## 1. Project Scope

This project is a personal portfolio website for an Information Systems student.

The website is a single-page, static frontend application designed to present personal background, education, projects, skills, learning activities, interests, achievements, future plans, and contact information.

### Core requirements
- Maintain a single-page portfolio structure.
- Support Kazakh, Russian, and English languages.
- Provide responsive layouts for desktop, tablet, and mobile devices.
- Keep navigation simple and section-based.
- Use a minimalist editorial visual style.
- Deploy as a static website compatible with InfinityFree hosting.

### Out of scope
Do not introduce the following unless explicitly requested:
- Backend services or APIs
- Databases
- Authentication or user accounts
- Admin panels or CMS
- E-commerce functionality
- Unnecessary frameworks or dependencies
- Features that are unrelated to the portfolio's purpose

Do not invent personal information, projects, experience, achievements, credentials, or contact details.

---

## 2. Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Vanilla JavaScript functionality through React
- lucide-react for icons

Prefer existing project technologies and dependencies. Do not add a new dependency unless it provides clear value and is justified.

---

## 3. Project Commands

Use the following commands for development and verification.

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Type checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

### Production build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

Before considering a change complete, run the relevant validation commands and address any errors introduced by the change.

---

## 4. Code Conventions

### React and TypeScript
- Use functional React components.
- Use TypeScript types for component props, data structures, and state where appropriate.
- Avoid `any` unless there is a clear justification.
- Keep components focused on a single responsibility.
- Reuse existing components and patterns where practical.
- Avoid unnecessarily large components.

### Structure
- Keep reusable UI components in `src/components/`.
- Keep translation data in `src/i18n/`.
- Keep language-related logic within the existing localization architecture.
- Separate content from presentation logic where practical.
- Avoid duplicating code across language versions or components.

### Styling
- Use the existing Tailwind CSS setup and project styling conventions.
- Maintain the minimalist editorial design.
- Use whitespace, typography, and clear hierarchy rather than excessive decoration.
- Avoid unnecessary gradients, shadows, animations, visual clutter, and generic AI-generated design patterns.
- Ensure styles work across desktop, tablet, and mobile screen sizes.

### Accessibility
- Use semantic HTML elements.
- Maintain logical heading order.
- Ensure interactive elements are keyboard accessible.
- Provide visible focus states.
- Use accessible labels for controls.
- Provide meaningful alternative text for relevant images.
- Maintain readable text contrast.
- Respect reduced-motion preferences when implementing animations.

### Localization
- Support Kazakh, Russian, and English.
- Keep translations organized in the existing localization files.
- Do not hardcode user-facing text into components when it should be localized.
- Ensure all essential content and interface elements are translated.
- Preserve correct UTF-8 encoding.
- Review translations for accuracy and natural language usage.

### Privacy and security
- Do not expose private or sensitive personal information.
- Do not commit API keys, credentials, tokens, passwords, or secrets.
- Do not introduce unnecessary data collection.
- Avoid unsafe HTML rendering and insecure external link patterns.
- Use `rel="noopener noreferrer"` for external links opened in new tabs.

---

## 5. Development Workflow

When implementing a new feature or modifying existing functionality:

1. Inspect the relevant files and existing implementation.
2. Understand the requirements and intended behavior.
3. Make the smallest reasonable change.
4. Reuse existing components, styles, and localization patterns.
5. Avoid unrelated modifications.
6. Verify the change using appropriate checks.
7. Report what changed, files affected, and any remaining limitations.

Do not rewrite large parts of the project to implement a small feature.

Do not remove existing functionality unless explicitly requested or necessary to fix a documented issue.

---

## 6. Acceptance Criteria

A change is considered acceptable when:

- It meets the requested requirements.
- Existing functionality continues to work.
- TypeScript type checking passes.
- ESLint reports no new relevant errors.
- The production build succeeds.
- The layout remains responsive.
- The implementation follows the established component and styling conventions.
- User-facing content is localized where required.
- No fabricated personal information or exposed secrets are introduced.
- No unnecessary dependencies or unrelated features are added.

For UI changes, verify the result at both desktop and mobile viewport sizes.

For localization changes, verify the affected content in Kazakh, Russian, and English.

For navigation changes, verify that all affected links and target sections work correctly.

---

## 7. AI Agent Instructions

- Treat this file as the project's working guidance.
- Review the existing code before making changes.
- Do not assume a feature requires a backend.
- Do not fabricate personal content.
- Do not silently change the project's architecture or technology stack.
- Explain significant design or implementation decisions.
- Identify limitations or failed checks honestly.
- Prefer simple, maintainable solutions over unnecessary complexity.