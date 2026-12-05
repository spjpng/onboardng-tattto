"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isActive } from "./Header";

// Panel directly under the header (pushes content, not an overlay).
export function MobileMenu({
  open,
  onNavigate,
  pathname,
}: {
  open: boolean;
  onNavigate: () => void;
  pathname: string;
}) {
  return (
    <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg-header md:hidden">
      <div className="px-4 pb-4 pt-5">
        <p className="text-[15px] text-white">{site.addressLine}</p>
        <a href={`tel:${site.phone.tel}`} className="mt-1 block text-[15px] text-crimson-text">
          {site.phone.display}
        </a>
        <div className="mt-4 h-px bg-line" />
        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {site.nav.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn("flex h-11 items-center text-lg", active ? "text-crimson-text" : "text-nav")}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href={site.bookNow.href}
          onClick={onNavigate}
          className={cn(buttonVariants({ variant: "header", size: "header" }), "mt-3 w-full")}
        >
          {site.bookNow.label}
        </Link>
      </div>
    </div>
  );
}
