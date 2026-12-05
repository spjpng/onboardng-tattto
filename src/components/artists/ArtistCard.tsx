import Image from "next/image";
import Link from "next/link";
import { artistsPage, type Artist } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <article>
      {/* Desktop */}
      <div className="hidden items-center gap-[93px] md:grid md:grid-cols-2">
        <Image
          src={artist.image}
          alt={artist.imageAlt}
          width={448}
          height={560}
          sizes="(min-width: 1280px) 590px, 45vw"
          className="h-auto w-full rounded-xl border border-white/10"
        />
        <div>
          <h2 className="text-[34px] font-bold uppercase leading-tight tracking-[0.06em] text-fg">{artist.name}</h2>
          <p className="mt-3 inline-block border border-crimson bg-[rgba(151,12,28,0.12)] px-2.5 py-1.5 text-sm font-bold uppercase tracking-[0.12em] text-crimson-text">
            {artist.style}
          </p>
          <p className="mt-6 max-w-[500px] text-lg leading-[1.6] text-muted">{artist.bio}</p>
          <Link href="/book" className={cn(buttonVariants(), "mt-8")}>
            {artist.bookLabel}
          </Link>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#151515] p-3 md:hidden">
        <Image
          src={artist.image}
          alt={artist.imageAlt}
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-lg object-cover object-top"
        />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold uppercase tracking-[0.04em] text-fg">{artist.name}</h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-crimson-text">{artist.style}</p>
        </div>
        <Link href="/book" className={cn(buttonVariants({ size: "sm" }), "shrink-0 px-4")}>
          {artistsPage.mobileBookLabel}
        </Link>
      </div>
    </article>
  );
}
