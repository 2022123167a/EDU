"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Info, Minus } from "lucide-react";
import { buildLangPath, LangCode } from "@/lib/i18n";
import type { CompareData, CompareUniversityRow } from "@/lib/types";

interface CompareClientProps {
  lang: LangCode;
  data: CompareData;
}

export function CompareClient({ lang, data }: CompareClientProps) {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<[string, string, string]>(["", "", ""]);

  // Auto-populate from ?u=slug1,slug2,slug3 sent by the Smart Compare Tray
  useEffect(() => {
    const raw = searchParams.get("u");
    if (!raw) return;
    const slugs = raw.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3);
    const next: [string, string, string] = ["", "", ""];
    slugs.forEach((slug, i) => {
      const idx = data.universities.findIndex((u) => u.s === slug);
      if (idx >= 0) next[i] = String(idx);
    });
    if (next.some(Boolean)) setSelected(next);
  }, [searchParams, data.universities]);

  const picks: (CompareUniversityRow | null)[] = selected.map((idx) =>
    idx === "" ? null : data.universities[Number(idx)] || null
  );

  const hasAny = picks.some(Boolean);
  const rows = data.labels.rows;

  const renderYesNo = (v: boolean) =>
    v ? (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        <Check className="h-3.5 w-3.5" />
        {data.labels.yes}
      </span>
    ) : (
      <span className="inline-flex items-center text-slate-400 dark:text-slate-600">
        <Minus className="h-4 w-4" />
      </span>
    );

  const metricRows: { label: string; render: (u: CompareUniversityRow) => React.ReactNode }[] = [
    {
      label: rows[0],
      render: (u) => (
        <span className="font-semibold text-[#16325C] dark:text-[#F8FAFC]">{u.t}</span>
      ),
    },
    { label: rows[1], render: (u) => u.c },
    { label: rows[2], render: (u) => u.ci },
    { label: rows[3], render: (u) => u.f },
    { label: rows[4], render: (u) => u.fc },
    { label: rows[5], render: (u) => renderYesNo(u.en) },
    { label: rows[6], render: (u) => renderYesNo(u.tr) },
    { label: rows[7], render: (u) => renderYesNo(u.ho) },
    { label: rows[8], render: (u) => renderYesNo(u.me) },
    { label: rows[9], render: (u) => renderYesNo(u.de) },
    { label: rows[10], render: (u) => renderYesNo(u.eg) },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs dark:border-[#1E293B] dark:bg-[#111C33]"
          >
            <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
              {data.selectAriaLabels[slot] || `#${slot + 1}`}
            </label>
            <select
              aria-label={data.selectAriaLabels[slot] || `#${slot + 1}`}
              value={selected[slot]}
              onChange={(e) => {
                const next = [...selected] as [string, string, string];
                next[slot] = e.target.value;
                setSelected(next);
              }}
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#16325C] focus:border-[#16325C] focus:bg-white focus:outline-none dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#F59E0B] cursor-pointer"
            >
              <option value="">{data.labels.pick}</option>
              {data.universities.map((u, idx) => (
                <option key={u.s} value={String(idx)}>
                  {u.n} — {u.c}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {!hasAny ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-[#64748B] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-slate-400">
          {data.labels.hint}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs dark:border-[#1E293B] dark:bg-[#111C33]">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1E293B] dark:bg-[#0B1120]/70">
                  <th className="w-44 px-5 py-4 text-start text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400" />
                  {picks.map((u, i) => (
                    <th
                      key={i}
                      className="px-5 py-4 text-start font-extrabold text-[#16325C] dark:text-[#F8FAFC]"
                    >
                      {u ? (
                        <Link
                          href={buildLangPath(lang, `/universities/${u.s}/`)}
                          className="text-base hover:text-[#1E40AF] hover:underline dark:hover:text-[#F59E0B]"
                        >
                          {u.n}
                        </Link>
                      ) : (
                        <span className="text-slate-300 dark:text-slate-600">—</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1E293B]">
                {metricRows.map((row, ri) => (
                  <tr
                    key={ri}
                    className="hover:bg-[#F8FAFC]/70 dark:hover:bg-[#0B1120]/40"
                  >
                    <th className="bg-[#F8FAFC]/60 px-5 py-3.5 text-start font-semibold text-[#64748B] dark:bg-[#0B1120]/40 dark:text-slate-400">
                      {row.label}
                    </th>
                    {picks.map((u, i) => (
                      <td
                        key={i}
                        className="px-5 py-3.5 text-[#334155] dark:text-[#CBD5E1]"
                      >
                        {u ? (
                          row.render(u)
                        ) : (
                          <span className="text-slate-300 dark:text-slate-600">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm text-[#334155] dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-[#CBD5E1]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            <p>{data.labels.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
