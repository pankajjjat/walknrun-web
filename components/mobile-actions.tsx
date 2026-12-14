import Link from "next/link";
import { branches } from "@/data/site";

export function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={branches[0].phoneHref}
          className="flex h-11 items-center justify-center rounded-full border border-line text-sm font-medium"
        >
          Call us
        </a>
        <Link
          href="/contact"
          className="flex h-11 items-center justify-center rounded-full bg-ink text-sm font-medium text-white"
        >
          Book appointment
        </Link>
      </div>
    </div>
  );
}
