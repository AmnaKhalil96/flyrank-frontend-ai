# WORKFLOW.md

## FE-03: Company Settings — AI-Assisted Development Workflow

**Branch:** `feature/settings-form-v2`  
**v1 baseline:** commit `47d510f` — `feat(settings): implement initial company settings form`

---

## Round 1 vs Round 2 Workflow

Round 1 accepted the AI output in a single pass. Commit `47d510f` produced all four form sections, React Hook Form, and Zod validation. It passed `tsc` and `eslint` with zero errors.

Round 2 used a detailed specification covering accessibility requirements, theme support, edge cases, and an explicit verification loop. The output was reviewed against that specification before acceptance. Four gaps were found and corrected.

---

## Correctness: v1 vs v2

All differences below are confirmed by `git diff HEAD`:

- **Missing logo placeholder.** v1 opened General Information with `companyName`. v2 adds `LogoUploadPlaceholder` rendered first in the section grid.
- **No light theme.** v1 set all variables under a single `:root`, giving every user `--background: #050608`. v2 adds `@media (prefers-color-scheme: light)` with 12 overrides and a `[data-theme="light"]` selector.
- **Select missing dropdown indicator.** v1 used `appearance-none` with no replacement arrow. v2 adds `ChevronDown` and `pr-10` padding.
- **`aria-describedby` on a non-focusable element.** Covered below.

---

## Accessibility: The `aria-describedby` Issue

v1 `form-field.tsx` placed `aria-describedby` on a wrapper `<div>`:

```tsx
<div aria-describedby={describedBy}>
  {children}
</div>
```

`aria-describedby` must be on the element that receives focus. A non-interactive `<div>` is never focused, so hints and error messages were never announced by assistive technology. TypeScript allowed this — `aria-describedby` is valid on any HTML element — and ESLint has no rule restricting it to focusable elements. The bug was type-safe, lint-clean, and undetectable by automated tooling.

v2 fixes this with `React.cloneElement`, injecting `aria-describedby` as a prop onto the child. `Input`, `Select`, and `Textarea` spread `...props` onto their native element, so the attribute lands on `<input>`, `<select>`, or `<textarea>` where assistive technology expects it.

---

## Edge Cases

The v2 logo Upload button is `disabled` with `aria-describedby="logo-hint"` pointing to "Requires backend integration." A keyboard user gets a clear explanation instead of a silent disabled button with no context.

---

## Review Effort and AI Mistake Discovered

All four v1 issues were invisible to `tsc` and `eslint`. They were identified during Round 2 by checking the output against the specification and WCAG documentation. The `aria-describedby` placement in `form-field.tsx` is a concrete error produced by AI-assisted generation — type-safe, lint-clean, semantically wrong — caught only through deliberate review.

---

## Verification

```
npx tsc --noEmit                  # zero errors
npx eslint src/ --max-warnings=0  # zero warnings
npx next build                    # clean; /admin/settings listed as static route
git diff --stat                   # 4 source files changed, no unrelated files touched
```

---

## Lesson Learned

A generated implementation that compiles and lints is not a finished implementation. The most significant bug in this project — broken screen reader behavior on every form field — survived every automated check. Catching it required a specification that named the requirement and a review pass that went beyond running tools.

AI accelerates writing code. Specifications, constraints, and verification are the engineering work.
