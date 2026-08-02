# CLAUDE.md

## Project

FlyRank Frontend AI Engineering Capstone

## AI Assistant

Claude Code

## Development Stack

- React
- Next.js
- TypeScript
- Tailwind CSS

## Coding Standards

- Use TypeScript whenever possible.
- Write clean and readable code.
- Keep components reusable.
- Follow React best practices.
- Follow Conventional Commits.
- Use AI responsibly.
- Ask Claude Code before implementing complex features.

## Project Goal

Build production-quality frontend applications using AI-assisted development.

## Engineering Rules

Rules learned from AI-assisted development on this project. Each rule is concrete enough to fail a code review.

**1. Forms must use React Hook Form and Zod.**
Every production form in this project uses React Hook Form for state management and Zod for validation. The Zod schema in `src/lib/validations/` is the single source of truth for field rules and error messages. Uncontrolled inputs are not permitted in production forms.

**2. `aria-describedby` must be on the focusable control, not a wrapper element.**
When a `FormField` abstraction generates hint and error IDs, it must inject `aria-describedby` directly onto the native `<input>`, `<select>`, or `<textarea>` — not onto a containing `<div>`. A `<div>` is never focused, so assistive technology will never announce the linked text. TypeScript and ESLint do not catch this error. The fix used in this project is `React.cloneElement` to inject the prop onto the child control before rendering.

**3. Every AI-assisted feature must pass the full verification loop before it is considered complete.**
Required checks, in order: `npx tsc --noEmit` (zero type errors), `npx eslint src/ --max-warnings=0` (zero warnings), `npx next build` (clean production build), and `git diff --stat` to confirm only intended files were changed. Passing TypeScript and ESLint is necessary but not sufficient — specification compliance and WCAG correctness require manual review. All four issues found in the Round 1 vs Round 2 comparison were invisible to automated tooling.

**4. Components must use the project's semantic CSS tokens and must support both themes.**
No component file may contain hardcoded dark-theme hex values such as `#050608`, `#141922`, or `rgba(255,255,255,0.08)`. All color and surface values must come from the semantic tokens defined in `src/app/globals.css` (e.g., `bg-card`, `text-foreground`, `border-border`). Both light and dark theme variable sets must be present in `globals.css`. A single `:root` block covering only one theme is not a complete implementation.