# Design system and interaction spec

**Status:** the reference site's stylesheet could not be retrieved, so tokens below are my own, not extracted.
Replace the values in `app/globals.css` `:root` once you have the real ones; every component reads from them.

## Tokens
- Color: --bg #0D0D0B, --surface #161613, --ink #F3F0E9, --ink2 #A9A497, --ink3 #77736A, --line #2A2925, --accent #FF5C35
- Radius: --r-s 12, --r-m 20, --r-l 28, pill 999
- Spacing: --section-y clamp(72px,10vw,120px), --gap 16px, 4px scale elsewhere
- Type: Bricolage Grotesque (display, 400–600), Instrument Sans (body)
- Easing: cubic-bezier(.22,1,.36,1) everywhere

## Interactions
- Load: curtain lifts after a 1.4s counter; hero name rises per letter (45ms stagger)
- Scroll: [data-reveal] fades and rises 32px over .9s, 80ms stagger via --d, IntersectionObserver at 15%
- Cards: lift 4–6px, border to ink; accent underline wipes in on service cards
- Rows (focus, certifications): ink fill rises from bottom, text inverts, arrow rotates
- Timeline: accent line draws top to bottom on reveal; dots fill on hover
- Ribbon: 36s linear loop, pauses on hover; reduced-motion disables all loops
