# Portfolio Carlos — Design System

## 1. Visual Theme & Atmosphere

Dark-mode-native technical portfolio with editorial pacing, border-defined depth, restrained electric-blue accents, and CSS-built product mockups. The interface should feel precise and authored, never like a SaaS template.

## 2. Color Palette & Roles

- Page: `#0B0D13`
- Surface: `#10131B`
- Elevated: `#171B25`
- Primary text: `#F1F4FA`
- Secondary text: `#B3BDCC`
- Muted text: `#818B9C`
- Accent: `#7CA2FF`
- Accent strong: `#405FD6`
- Success: `#62D7A4`
- Subtle border: `rgba(255,255,255,.09)`
- Strong border: `rgba(255,255,255,.16)`
- Focus: `#7CA2FF`

The light alternative uses an off-white canvas, white surfaces, navy text, and a deeper accessible blue accent.

## 3. Typography Rules

- Primary: Inter-compatible system sans stack.
- Technical labels: system monospace.
- Hero: 48–76px, weight 600, line-height 0.98, tracking `-0.045em`.
- Section headings: 32–48px, weight 550–600, tight tracking.
- Body: 16–18px, line-height 1.65.
- Labels: 11–13px monospace, uppercase, tracking `0.12em`.

## 4. Component Stylings

- Buttons: 8px radius, 44px minimum height, strong primary fill or translucent bordered secondary.
- Cards: 12–18px radius, subtle translucent border, no decorative drop shadow.
- Inputs: dark surface, 8px radius, visible labels and focus ring.
- Navigation: sticky translucent surface, restrained blur, visible active/hover/focus states.
- Badges: compact pills only for status and metadata.

## 5. Layout Principles

- Mobile-first, 1200px content maximum.
- 24px mobile gutters, 32px tablet gutters, 48px desktop gutters.
- Major section rhythm: 88px mobile, 136px desktop.
- Projects use alternating editorial layouts instead of repeated small cards.
- Reading width is capped at 672px.

## 6. Depth & Elevation

Use background luminance steps and translucent borders. Shadows are reserved for focus rings and the sticky navigation edge. Avoid glassmorphism-heavy panels.

## 7. Do's and Don'ts

- Do reserve blue for actions, focus, and a few technical signals.
- Do use monospace only for technical labels.
- Do keep project case studies content-rich and visually distinct.
- Do not use skill percentages, generic metrics, or invented claims.
- Do not stack cards inside cards.
- Do not use large glowing gradients behind every section.

## 8. Responsive Behavior

- Under 768px: mobile navigation drawer, one-column hero and projects, full-width CTAs.
- From 768px: two-column about and technology layouts.
- From 1024px: split hero and alternating case-study grids.
- All touch targets are at least 44px; mockups preserve aspect ratio; no horizontal page overflow.
- Motion is removed under `prefers-reduced-motion: reduce`.

## 9. Agent Prompt Guide

Preserve the near-black canvas, restrained accessible blue accent, tight display typography, thin borders, generous editorial whitespace, and CSS-built technical mockups. Any new section must reuse semantic tokens and include responsive, hover, focus-visible, disabled, and reduced-motion behavior where applicable.
