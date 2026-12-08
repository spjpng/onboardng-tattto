"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ui } from "@/content/site";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

export function BeforeAfter({ before, after, title }: { before: string; after: string; title: string }) {
  const [x, setX] = React.useState(50);
  const ref = React.useRef<HTMLDivElement>(null);
  const dragging = React.useRef(false);

  const setFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setX(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  // data-no-drag tells the mobile carousel (Embla watchDrag) not to swipe while the slider is dragged.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: x - 5, ArrowDown: x - 5, ArrowRight: x + 5, ArrowUp: x + 5, Home: 0, End: 100 };
    if (e.key in map) {
      e.preventDefault();
      setX(clamp(map[e.key]));
    }
  };

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      data-no-drag
      className="group relative aspect-square w-full cursor-ew-resize select-none overflow-hidden rounded-xl bg-[#1a1a1a]"
      style={{ touchAction: "pan-y" }}
    >
      <Image
        src={before}
        alt={ui.beforeAlt(title)}
        fill
        sizes="(min-width: 768px) 360px, 100vw"
        draggable={false}
        className="pointer-events-none object-cover"
      />
      <span className="pointer-events-none absolute left-4 top-4 z-[1] rounded-full bg-black/70 px-3 py-1 text-xs font-bold uppercase text-white">
        {ui.before}
      </span>

      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
        <Image src={after} alt={ui.afterAlt(title)} fill sizes="(min-width: 768px) 360px, 100vw" draggable={false} className="object-cover" />
        <span className="absolute right-4 top-4 rounded-full bg-crimson px-3 py-1 text-xs font-bold uppercase text-white">
          {ui.after}
        </span>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 z-[3] w-[3px] -translate-x-1/2 bg-white" style={{ left: `${x}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={ui.sliderLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(x)}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="absolute top-1/2 z-[4] flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md transition-transform group-hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
        style={{ left: `${x}%` }}
      >
        <ChevronLeft className="-mr-0.5 size-4" strokeWidth={2.5} />
        <ChevronRight className="-ml-0.5 size-4" strokeWidth={2.5} />
      </div>
    </div>
  );
}
