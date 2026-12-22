import Link from "next/link";

interface StackMarqueeProps {
  items: string[];
}

const ACCENT_DOTS = [
  "bg-[#FF6B7A]",
  "bg-[#2F81F7]",
  "bg-[#FFC224]",
  "bg-[#6366F1]",
];

export function StackMarquee({ items }: StackMarqueeProps) {
  const uniqueItems = Array.from(
    new Set(items.map((item) => item.trim()).filter(Boolean)),
  );
  if (uniqueItems.length === 0) return null;

  const track = [
    ...uniqueItems,
    ...uniqueItems,
    ...uniqueItems,
    ...uniqueItems,
  ];

  return (
    <div className="overflow-hidden">
      <div className="relative overflow-hidden bg-black py-10 md:py-12 -rotate-[4deg] mt-14 md:mt-20 mb-14 min-w-[120vw] -mx-[10vw] border-y-4 border-black">
        <div className="flex items-center gap-10 md:gap-14 animate-marquee whitespace-nowrap w-max">
          {track.map((label, index) => (
            <Link
              key={`${label}-${index}`}
              href={`/projects?skill=${encodeURIComponent(label)}`}
              className="inline-flex items-center gap-4 text-white text-2xl md:text-3xl font-bold tracking-tight hover:text-[#FFC224] transition-colors"
            >
              <span
                className={`w-3.5 h-3.5 rounded-full ${ACCENT_DOTS[index % ACCENT_DOTS.length]} flex-shrink-0`}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
