"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryPage, ui } from "@/content/site";

export type LightboxImage = { src: string; width: number; height: number };

// Shared by Featured Work and the Gallery. Radix traps focus, closes on Escape / backdrop
// and returns focus to the tile that opened it.
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const count = images.length;
  const current = open ? images[index] : null;

  // Remember the tile that opened the lightbox so focus returns to it on close.
  const opener = React.useRef<HTMLElement | null>(null);
  if (open && opener.current === null && typeof document !== "undefined") {
    opener.current = document.activeElement as HTMLElement | null;
  }

  const go = React.useCallback(
    (delta: number) => {
      if (index === null || count === 0) return;
      onIndexChange((index + delta + count) % count);
    },
    [index, count, onIndexChange],
  );

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          opener.current?.focus();
          opener.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <DialogTitle className="sr-only">{galleryPage.lightboxAlt}</DialogTitle>
        <DialogDescription className="sr-only">
          {index !== null ? `${index + 1} / ${count}` : ""}
        </DialogDescription>
        {current ? (
          <Image
            key={current.src}
            src={current.src}
            alt={galleryPage.lightboxAlt}
            width={current.width}
            height={current.height}
            sizes="90vw"
            className="h-auto max-h-[85vh] w-auto max-w-[90vw] object-contain"
          />
        ) : null}
        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={ui.prevImage}
              className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={ui.nextImage}
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        ) : null}
        <DialogClose
          aria-label={ui.close}
          className="absolute right-4 top-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X className="size-5" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
