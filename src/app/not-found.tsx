import type { Metadata } from "next";
import Link from "next/link";
import { notFoundPage } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: notFoundPage.title },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-113px)] flex-col items-center justify-center bg-[#222] px-4 text-center">
      <h1 className="text-4xl font-bold text-white">{notFoundPage.code}</h1>
      <p className="mt-4 text-xl text-muted">{notFoundPage.text}</p>
      <Link href={notFoundPage.link.href} className="mt-4 text-crimson-text underline hover:text-white">
        {notFoundPage.link.label}
      </Link>
    </section>
  );
}
