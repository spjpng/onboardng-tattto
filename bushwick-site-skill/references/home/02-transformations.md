# Home 02: Transformations (`Transformations.tsx`)

Screenshots: `home-02-transformations-desktop.png`, `home-02-transformations-mobile-500.png`, `home-02b-transformations-next-slide-mobile-500.png`. Also rendered on `/book` (book.md).

## Layout
- Section bg `--bg` with the crimson bottom glow, padding 80px 0, hairline above.
- `SectionHeading`: H2 **"Transformations"**, sub-copy **"Slide to see the transformation. We specialize in breathing new life into old tattoos, covering them completely, or creating custom masterpieces."**
- Embla carousel (shadcn Carousel) of 3 slides, in order: **Custom**, **Reworks**, **Cover-Ups**.
- Each slide: H3 above (uppercase 20px, 700, tracking `0.12em`, centred, `--fg`), then a `BeforeAfter` slider (before-after-slider.md).
- **Desktop (md and up)**: all 3 visible in a row, gap 16px, each square (~307px at 1000 wide, ~360px at 1440). Arrows hidden, carousel not draggable.
- **Mobile**: one slide per view, full width, square, the next slide slightly peeking. Two 40px round buttons centred below: Previous (bg `#1A1A1A`, white lucide `ArrowLeft`, 40% opacity and disabled at the first slide) and Next (bg `--crimson`, white `ArrowRight`, disabled at the last). Swipe works.

## Data
```ts
transformations: {
  title: "Transformations",
  sub: "Slide to see the transformation. We specialize in breathing new life into old tattoos, covering them completely, or creating custom masterpieces.",
  items: [
    { title: "Custom",    before: "/images/transformations/custom-before.png",  after: "/images/transformations/custom-after.png" },
    { title: "Reworks",   before: "/images/transformations/reworks-before.png", after: "/images/transformations/reworks-after.png" },
    { title: "Cover-Ups", before: "/images/transformations/coverups-before.png",after: "/images/transformations/coverups-after.png" },
  ],
}
```
What the photos show: Custom = bare forearm → colour skull in a flat cap with red roses; Reworks = faded black panther → re-saturated black panther; Cover-Ups = small dotted bird tattoo → red roses with a "KEN / MOM / LIAM / AIDAN" banner.

## Notes
- This section sits before the booking CTA so visitors see the work first.
- Focus ring on the carousel buttons is crimson, not the browser blue (known issue on the live site).
