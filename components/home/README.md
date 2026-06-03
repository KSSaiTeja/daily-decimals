# Home Page Structure

This folder separates **semantic page structure** from the raw Figma-exported code.

## Where to edit

- `home-page.tsx`  
  Artboard wrapper + dynamic loading entry for the home page.

- `home-page-content.tsx`  
  High-level section composition in visual order.

- `sections/*`  
  Semantic section modules (`HeroSection`, `AboutSection`, `ServicesSection`, etc).

- `generated/*.generated.tsx`  
  Low-level Figma-generated primitives split by section.
  Keep these files as generated internals; avoid manual business-logic edits here.

## Naming conventions

- **Semantic components** (public): `HeroSection`, `ContactSection`, `FooterCtaSection`
- **Generated internals**: allowed to keep Figma-style atom names
- **Frame exports from generated file**: end with `Frame` to mark them as layout roots

## Why this structure

- Developers navigate by sections, not thousands of generated lines.
- Visual fidelity remains unchanged because generated markup is preserved.
- Future refactors can replace generated internals section-by-section safely.
