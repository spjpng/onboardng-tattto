"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site, ui } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line transition-colors duration-300",
        scrolled ? "bg-[rgba(20,20,20,0.85)] backdrop-blur-md" : "bg-bg-header",
      )}
    >
      <div className="relative flex h-20 items-center justify-center px-4 md:h-[78px] md:justify-between md:px-7">
        <Link href="/" className="flex items-center gap-3" aria-label={site.name}>
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={40}
            height={49}
            priority
            className="h-[49px] w-10"
          />
          <span className="hidden text-2xl font-bold tracking-[0.1em] text-white lg:inline">{site.wordmark}</span>
        </Link>

        <div className="hidden items-center md:flex">
          <div className="mr-6 hidden text-right text-xs leading-4 xl:block">
            <p className="text-white">{site.addressLine}</p>
            <a href={`tel:${site.phone.tel}`} className="text-crimson-text hover:text-white">
              {site.phone.display}
            </a>
          </div>
          <span aria-hidden className="mr-6 hidden h-7 w-px bg-white/10 xl:block" />
          <nav aria-label="Main" className="flex items-center gap-5 lg:gap-8">
            {site.nav.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[15px] transition-colors",
                    active ? "text-crimson-text" : "text-nav hover:text-white",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <Link href={site.bookNow.href} className={cn(buttonVariants({ variant: "header", size: "header" }), "ml-8")}>
            {site.bookNow.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? ui.closeMenu : ui.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={cn(
            "absolute right-4 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-white md:hidden",
            scrolled && !open ? "border border-white" : "border border-transparent",
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <MobileMenu open={open} onNavigate={() => setOpen(false)} pathname={pathname} />
    </header>
  );
}
