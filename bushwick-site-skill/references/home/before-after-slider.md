# Component: `BeforeAfter.tsx` (comparison slider)

Used by Transformations on `/` and `/book`. Photos: `/images/transformations/{custom,reworks,coverups}-{before,after}.png`.

## Visual
- Square, rounded 12px, `overflow-hidden`, `relative`, `touch-action: pan-y` on the container.
- Two stacked images (`fill`, `object-cover`): BEFORE underneath, AFTER on top clipped with `clip-path: inset(0 0 0 X%)` so AFTER shows to the right of the divider.
- Divider: 3px white vertical line at X%.
- Handle: 44px white circle centred on the line, containing lucide `ChevronLeft` + `ChevronRight` (black, 16px) side by side.
- Labels: top-left pill **"BEFORE"** (bg `rgba(0,0,0,0.7)`, white 12px bold uppercase, rounded-full, padding 4px 12px); top-right pill **"AFTER"** (bg `--crimson`, white). The AFTER pill sits on the AFTER layer, so it disappears as the after image is dragged off to the right.
- Starts at X = 50.

## Interaction
- Pointer events (mouse + touch + pen): pointerdown on the container or handle starts dragging and calls `setPointerCapture`; pointermove sets X from the pointer's x relative to the container, clamped 0–100; pointerup ends.
- Clicking anywhere on the image jumps the divider there.
- Dragging right reveals more BEFORE; dragging left reveals more AFTER (at X=0 the whole image is AFTER).
- Keyboard: the handle is focusable, `role="slider"`, `aria-label="Before and after comparison"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow={X}`. ArrowLeft/ArrowRight move 5%, Home/End go to 0/100.
- Inside the mobile carousel, `stopPropagation` on pointerdown so dragging the slider never swipes the carousel.
