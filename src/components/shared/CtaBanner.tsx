import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CtaData } from "@/lib/types";

export function CtaBanner({ data }: { data: CtaData | null }) {
  if (!data) return null;
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#16325C] via-[#1A3B6E] to-[#1E40AF] px-6 py-10 text-white shadow-[0_8px_24px_-8px_rgba(22,50,92,0.22)] sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-[#F59E0B]/15 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {data.title}
              </h2>
              {data.subtitle && (
                <p className="mt-2.5 text-base text-slate-200/90">{data.subtitle}</p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {data.primaryCta && (
                <a
                  href={data.primaryCta.href}
                  target={data.primaryCta.href.startsWith("http") ? "_blank" : undefined}
                  rel={data.primaryCta.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cn(buttonVariants({ variant: "amber", size: "lg" }))}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{data.primaryCta.label}</span>
                </a>
              )}
              {data.secondaryCta && (
                <Link
                  href={data.secondaryCta.href}
                  className={cn(buttonVariants({ variant: "ghostLight", size: "lg" }))}
                >
                  {data.secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
