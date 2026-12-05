import { services } from "@/content/site";

export function ServiceGrid() {
  return (
    <ul className="mx-auto mt-16 grid max-w-[893px] grid-cols-1 gap-6 px-4 md:grid-cols-3">
      {services.map((s) => (
        <li
          key={s}
          className="flex min-h-[95px] items-center justify-center rounded-xl border border-white/10 bg-tile-mobile px-4 text-center transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.35)] md:bg-tile"
        >
          <h3 className="text-base font-bold uppercase leading-[1.45] tracking-[0.03em] text-[#1a1a1a]">{s}</h3>
        </li>
      ))}
    </ul>
  );
}
