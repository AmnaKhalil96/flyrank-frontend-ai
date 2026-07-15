# DESIGN_SYSTEM.md

# Innovaira Tech Design System
Version: 2.0

> "Premium Digital Experiences for Businesses That Want to Grow."

---

# Brand Vision

Innovaira Tech is a premium digital agency specializing in web development, UI/UX design, Shopify, ecommerce, branding, digital marketing, SEO, and social media management.

The company helps startups, SMEs, and growing businesses build modern digital experiences that increase trust, conversions, and revenue.

The website should immediately communicate:

• Premium Quality
• Trust
• Innovation
• Speed
• Simplicity
• Professionalism
• Scalability

Every page should feel like a high-end SaaS company rather than a traditional agency.

---

# Brand Personality

Innovative

Professional

Minimal

Luxury

Friendly

Human

Reliable

Modern

Confident

Never corporate boring.

Never childish.

Never cluttered.

---

# Inspiration

The design quality should be comparable to:

• Stripe
• Vercel
• Linear
• Framer
• Webflow
• Apple
• Notion
• Clerk
• Raycast
• Resend

The goal is not to copy these websites.

The goal is to achieve the same level of polish, spacing, animations, and user experience.

---

# Brand Colors

Primary

#3BA8F5

Primary Hover

#2D95E6

Secondary

#64C9FF

Accent

#8EE8FF

Dark

#050608

Surface

#0D1117

Card

#141922

Elevated Card

#1A2230

Border

rgba(255,255,255,.08)

Divider

rgba(255,255,255,.06)

Text Primary

#FFFFFF

Text Secondary

#B5C2D6

Text Muted

#7D8898

Success

#22C55E

Warning

#F59E0B

Danger

#EF4444

Info

#3BA8F5

---

# Gradients

Primary

#3BA8F5 → #64C9FF

Secondary

#1E7FE5 → #3BA8F5

Hero Glow

rgba(59,168,245,.35)

Blue Glass

rgba(59,168,245,.08)

Button Gradient

135deg

---

# Typography

Primary Font

Satoshi

Fallback

Inter

Display Font

Clash Display

Monospace

JetBrains Mono

H1

72px

H2

56px

H3

40px

H4

30px

Body

18px

Small

16px

Caption

14px

Line Height

1.6

Letter Spacing

-0.02em

Never use more than two primary fonts.

---

# Grid

Desktop Container

1280px

Content Width

1180px

12 Column Grid

Section Padding

140px

Component Gap

32px

Card Gap

24px

---

# Border Radius

Buttons

14px

Inputs

16px

Cards

22px

Dialogs

28px

Badges

999px

---

# Shadows

Soft

0 8px 30px rgba(0,0,0,.18)

Hover

0 20px 60px rgba(59,168,245,.18)

Blue Glow

0 0 40px rgba(59,168,245,.25)

Hero Glow

0 0 100px rgba(59,168,245,.15)

---

# Buttons

Primary

Gradient

Secondary

Glass

Ghost

Transparent

CTA

Animated

Hover

Lift

Glow

Scale 1.02

Transition

250ms

Buttons should always feel clickable.

---

# Cards

Glass Morphism

Backdrop Blur

Soft Border

Rounded Corners

Animated Hover

Micro Glow

Subtle Elevation

---

# Glass Effects

Blur

16px

Opacity

4-8%

Border

1px

Never overuse glassmorphism.

---

# Icons

Lucide

Heroicons

Simple Icons

SVG only.

No emojis.

---

# Illustrations

Modern

Minimal

Technology

Business

Developers

Marketing

Analytics

No generic office stock photos.

---

# Motion Principles

Motion should communicate hierarchy.

Never animate just because you can.

Every animation should have purpose.

Animation Duration

150-500ms

Use:

Framer Motion

GSAP

Lenis

Motion One

CountUp

SplitType

---

# Animation Library

Hero Reveal

Blur Reveal

Scroll Reveal

Parallax

Floating Objects

Mouse Parallax

Magnetic Buttons

Animated Gradient

Background Mesh

Cursor Glow

Card Hover

Section Transition

Loading Skeleton

Number Counter

Timeline Reveal

FAQ Accordion

Portfolio Filter Animation

Dashboard Chart Animation

Everything subtle.

Never flashy.

---

# Components

Navbar

Mega Menu

Hero

Animated Background

Services

Portfolio

Case Studies

Industries

Testimonials

Statistics

Pricing

FAQ

Blog

CTA

Footer

Contact

Newsletter

Chat Widget

Every component must be reusable.

---

# Forms

React Hook Form

Zod Validation

Inline Errors

Accessible Labels

ARIA

Keyboard Support

Focus States

Autocomplete

Loading State

Success State

Error State

Disabled State

---

# Dashboard

Dark Theme

Charts

Analytics

Lead Pipeline

CRM

Service Management

Portfolio CMS

Blog CMS

Settings

Media Library

Role Management

Future API Ready

---

# Chatbot

Floating AI Assistant

Capabilities

Answer FAQs

Recommend Services

Book Consultation

Collect Leads

Capture Email

Generate Quotes

Future

OpenAI

Claude

Knowledge Base

RAG

Human Handoff

---

# SEO

100% Server Rendered where possible

Metadata

Open Graph

Twitter Cards

Canonical

robots.txt

sitemap.xml

JSON-LD

Schema.org

Image Optimization

Semantic HTML

Internal Linking

Breadcrumbs

---

# Performance Goals

Lighthouse

95+

Performance

95+

SEO

100

Accessibility

100

Best Practices

100

CLS

<0.05

LCP

<2.5s

FID

Excellent

---

# Accessibility

WCAG AA

Keyboard Navigation

Screen Readers

Color Contrast

Reduced Motion

Visible Focus Ring

Semantic HTML

---

# Code Architecture

Feature Based Folder Structure

Reusable Components

Atomic Design Principles

Server Components by Default

Client Components Only When Needed

No Duplicate Logic

No Duplicate Styling

No Hardcoded Colors

No Hardcoded Spacing

Tailwind Tokens Only

Strict TypeScript

ESLint

Prettier

Absolute Imports

Clean Naming

Composition over duplication

---

# Development Principles

Build for scale.

Write code for future developers.

Optimize readability over cleverness.

Every component must have a single responsibility.

Never sacrifice accessibility for aesthetics.

Never sacrifice performance for animation.

Every section should answer one business question.

---

# User Journey

Landing

↓

Trust

↓

Services

↓

Proof

↓

Process

↓

Pricing

↓

FAQ

↓

Consultation

↓

Lead Capture

↓

Follow-up

Website should maximize conversions.

---

# AI Rules

Whenever AI generates code it MUST:

Follow this Design System.

Use reusable components.

Use TypeScript.

Be responsive.

Be accessible.

Be SEO friendly.

Use semantic HTML.

Follow Tailwind best practices.

Avoid duplicated code.

Avoid inline styles.

Avoid placeholder implementations.

Avoid TODO comments.

Generate production-ready code only.

Always explain architectural decisions before implementation.

Always verify generated code before considering the task complete.

---

# Definition of Done

A feature is complete only if:

✓ Fully Responsive

✓ Accessibility Checked

✓ SEO Optimized

✓ Animations Smooth

✓ TypeScript Clean

✓ ESLint Passes

✓ Reusable

✓ Mobile Tested

✓ Desktop Tested

✓ No Console Errors

✓ No Dead Code

✓ No Duplicate Logic

✓ Production Ready

---

# Innovaira Standard

Every visitor should think:

"This company looks premium."

Every developer should think:

"This codebase is beautifully organized."

Every client should think:

"I trust this team with my business."