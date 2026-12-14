import Image from "next/image";
import g1 from "@/assets/photos/gallery-1.jpg";
import g2 from "@/assets/photos/gallery-2.jpg";
import g3 from "@/assets/photos/gallery-3.jpg";
import g4 from "@/assets/photos/gallery-4.jpg";
import g5 from "@/assets/photos/gallery-5.jpg";
import g6 from "@/assets/photos/gallery-6.jpg";
import g7 from "@/assets/photos/gallery-7.jpg";
import g8 from "@/assets/photos/gallery-8.jpg";

const gallery = [g1, g2, g3, g4, g5, g6, g7, g8];

export function TextMarquee({ items }: { items: string[] }) {
  return (
    <div className="marquee-mask overflow-hidden border-b border-line bg-soft py-3.5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 pr-6 font-mono text-xs uppercase tracking-[0.2em] text-muted"
              >
                {item}
                <span className="dot" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhotoMarquee() {
  return (
    <div className="marquee-mask overflow-hidden border-b border-line bg-background py-6">
      <div className="flex w-max animate-marquee-slow">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
            {gallery.map((img, i) => (
              <div
                key={i}
                className="relative h-40 w-40 shrink-0 overflow-hidden rounded-lg border border-line sm:h-56 sm:w-56"
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="224px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
