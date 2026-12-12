import { Sparkles } from "lucide-react";

interface AnnouncementTickerProps {
  items: string[];
  isRtl: boolean;
}

export function AnnouncementTicker({ items, isRtl }: AnnouncementTickerProps) {
  const cleanItems = items.map((t) => t.trim()).filter(Boolean);
  if (!cleanItems.length) return null;

  // Repeat 3x inside each track so a single track is always wider than desktop/ultrawide screens
  const trackItems = [...cleanItems, ...cleanItems, ...cleanItems];
  const animationClass = isRtl ? "animate-marquee-rtl" : "animate-marquee-ltr";

  const renderTrack = (ariaHidden?: boolean) => (
    <div
      aria-hidden={ariaHidden}
      className={`flex shrink-0 items-center justify-around gap-8 min-w-full pr-8 will-change-transform group-hover:[animation-play-state:paused] ${animationClass}`}
    >
      {trackItems.map((text, idx) => (
        <span
          key={idx}
          aria-hidden={idx >= cleanItems.length ? true : undefined}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs font-semibold tracking-wide text-white/95 sm:text-[13px]"
        >
          {idx % cleanItems.length === 0 ? (
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
          ) : (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
            />
          )}
          <span
            dir="auto"
            className={idx % cleanItems.length === 0 ? "font-bold text-[#FCD34D]" : ""}
          >
            {text}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label={cleanItems[0]}
      dir="ltr"
      className="group relative flex w-full overflow-hidden border-b border-white/10 bg-[#16325C] py-2.5 text-white dark:border-[#1E293B] dark:bg-[#111C33]"
    >
      {/* Subtle edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#16325C] to-transparent dark:from-[#111C33] sm:w-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#16325C] to-transparent dark:from-[#111C33] sm:w-14"
      />

      {/* Two identical tracks inside a dir="ltr" overflow-hidden flex wrapper for instant-start, zero-gap looping */}
      {renderTrack(false)}
      {renderTrack(true)}
    </div>
  );
}
