"use client";

import * as React from "react";
import Link from "next/link";
import { site } from "@/content/site";

// Crimson strip linking to /book; crossfades between the two messages every ~4s.
// It sits above the sticky header, so it collapses out of view as soon as the page scrolls down
// and returns at the very top.
export function AnnouncementBar() {
  const messages = site.announcement;
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), reduce ? 6000 : 4000);
    return () => window.clearInterval(id);
  }, [messages.length]);

  return (
    <Link
      href="/book"
      className="relative z-[51] block h-[35px] overflow-hidden bg-crimson text-center text-sm font-medium text-white focus-visible:outline-offset-[-3px] focus-visible:outline-white"
    >
      <span className="sr-only">{messages.join(" / ")}</span>
      <span aria-hidden className="relative block h-full">
        {messages.map((m, i) => (
          <span
            key={m}
            className="announce-msg absolute inset-0 flex items-center justify-center px-4"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            {m}
          </span>
        ))}
      </span>
    </Link>
  );
}
