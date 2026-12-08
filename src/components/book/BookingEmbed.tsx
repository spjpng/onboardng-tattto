import Link from "next/link";
import { bookPage } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { BookingForm } from "./BookingForm";

// The live booking form is a Keep The Fees iframe. Keep it (rules.md #20).
export function BookingEmbed() {
  const src = process.env.NEXT_PUBLIC_BOOKING_EMBED_URL || bookPage.embedUrl;
  const deposit = process.env.NEXT_PUBLIC_DEPOSIT_URL;
  return (
    <div className="mx-auto mt-16 max-w-[770px] px-4 md:px-0">
      {src ? (
        <div className="overflow-hidden rounded-xl bg-white">
          <iframe src={src} title={bookPage.iframeTitle} className="block min-h-[1400px] w-full border-0" />
        </div>
      ) : (
        <BookingForm />
      )}
      {deposit ? (
        <div className="mt-6 flex justify-center">
          <Link href={deposit} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
            {bookPage.depositLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
