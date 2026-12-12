import { Suspense } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { WhatsAppFormClient } from "@/components/interactive/WhatsAppFormClient";
import { buttonVariants } from "@/components/ui/button";
import { getContactData, getSiteData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { PageHeader } from "./PageHeader";

export function ContactTemplate({ lang }: { lang: LangCode }) {
  const data = getContactData(lang);
  const site = getSiteData(lang);

  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={isRtlLang(lang)}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense fallback={null}>
                <WhatsAppFormClient
                  form={data.form}
                  whatsappNumber={site.whatsappNumber}
                  feedback={site.formFeedback}
                />
              </Suspense>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {data.sidebarCards.map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs"
                >
                  <h3 className="text-lg font-extrabold text-[#16325C]">{card.title}</h3>
                  {card.type === "steps" ? (
                    <ol className="mt-4 space-y-3">
                      {(card.items as { number: string; text: string }[]).map((s, si) => (
                        <li key={si} className="flex items-start gap-3 text-sm text-[#334155] dark:text-[#CBD5E1]">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16325C] text-xs font-bold text-white">
                            {s.number}
                          </span>
                          <span>{s.text}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul className="mt-4 space-y-2.5">
                      {(card.items as string[]).map((t, ti) => (
                        <li key={ti} className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {data.directWhatsappCta && (
                <a
                  href={data.directWhatsappCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
                >
                  <MessageCircle className="h-5 w-5 text-[#16A34A]" />
                  <span>{data.directWhatsappCta.label}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
