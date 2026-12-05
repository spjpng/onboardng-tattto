# Design tokens, type, buttons, motion

Put the colors in `globals.css` as CSS variables and expose them as Tailwind theme colors (`@theme` in Tailwind v4).

## Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#121212` | page background |
| `--bg-alt` | `#171717` | alternate section background |
| `--bg-header` | `#141414` | sticky header (scrolled: `rgba(20,20,20,0.85)` + backdrop blur) |
| `--footer` | `#000000` to `#040002`, faint crimson radial glow bottom-centre | footer |
| `--fg` | `#F7F5F0` | headings, primary text (warm off-white) |
| `--muted` | `#A3A3A3` | paragraphs, sub-copy |
| `--nav` | `#D4D4D4` | nav links, footer text links |
| `--crimson` | `#970C1C` | primary buttons, announcement bar, active pills, outline borders |
| `--crimson-text` | `#9F0C1D` | red headings (footer h4s, policy subheads), active nav link, phone number |
| `--gold` | `#E6AF07` | review stars |
| `--card-light` | `#F8F6F1` | review cards (border `#E5E2DA`) |
| `--tile` | `#D6D3CD` desktop, about `#C4C2BE` mobile | service tiles |
| `--border` | `rgba(255,255,255,0.08)` | hairlines between sections, header bottom border |
| `--credit` | `#F97316` | "Site built by" footer credit |

## Texture and glow
- **Grain**: every dark section has a very faint noise texture. Use a tiled noise PNG at about 4% opacity, or an SVG `feTurbulence` overlay in `GrainOverlay.tsx`, `pointer-events-none`, absolutely positioned.
- **Section hairlines**: home sections are separated by a 1px `--border` line.
- **Crimson glow**: Transformations, FAQ and the footer have `radial-gradient(ellipse at 50% 100%, rgba(151,12,28,0.18), transparent 60%)` at the bottom.

## Typography (Inter via `next/font/google`, weights 400 500 600 700 800 900)
| Element | Spec |
|---|---|
| Home hero H1 | weight 900, uppercase, tracking `-0.04em`, ~96px desktop / 44px mobile, line-height 0.95 |
| Page H1 (Our Artists, Gallery, Our Services, Contact & Policy, Request Your Appointment) | uppercase, 700, tracking `0.12em`, ~48px desktop / 40px mobile, centred |
| SEO page H1 | same as hero H1, ~56px desktop / 44px mobile, left-aligned |
| Section H2 | uppercase, 700, tracking `0.12em`–`0.15em`, ~28px desktop / 26px mobile, centred, `--fg` |
| Body | 16–18px, `--muted`, line-height 1.6 |
| Buttons | uppercase, 700, tracking `0.04em`, 15px |

Build `SectionHeading.tsx` (H2 + optional sub-copy paragraph, muted 18px, `max-w-2xl mx-auto text-center`) and reuse it everywhere.

## Buttons (extend the shadcn Button with these variants)
| Variant | Spec |
|---|---|
| `primary` | bg `--crimson`, white text, radius 8px, padding 16px 30px; hover slightly lighter crimson + `translateY(-1px)` |
| `outline` | transparent, 1px `--crimson` border, `--crimson` text, radius 8px, same size; hover fills crimson, white text |
| `header` | primary, smaller: padding 10px 16px, 14px text |

## Pills (`Pill.tsx`)
rounded-full, 1px border `rgba(255,255,255,0.12)`, bg `#151515`, uppercase 11–12px, tracking `0.08em`, muted text. Active (gallery filter): solid crimson, white text. Used for footer area links and gallery filters.

## Motion
- **Scroll reveal** (`Reveal.tsx`): each section fades and slides in once: opacity 0→1, translateY 24px→0, 600ms ease-out, triggered by IntersectionObserver (threshold ~0.15). Respect `prefers-reduced-motion` (show immediately).
- **Announcement bar**: text crossfades every ~4s (layout-shell.md).
- **Header**: translucent + blur after scrolling; the announcement bar collapses on scroll down and returns at the very top.
- **Hover**: image tiles scale to 1.05 over 300ms inside `overflow-hidden` containers; buttons per variants above.
