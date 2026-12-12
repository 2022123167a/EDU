"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FormDef, FormFieldDef } from "@/lib/types";

interface WhatsAppFormClientProps {
  form: FormDef;
  whatsappNumber: string;
  feedback: { confirm: string; copy: string };
}

export function WhatsAppFormClient({
  form,
  whatsappNumber,
  feedback,
}: WhatsAppFormClientProps) {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{ url: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Auto-prefill university field from ?u=... query parameter
  useEffect(() => {
    const u = searchParams.get("u");
    if (u) {
      setValues((prev) => ({ ...prev, uni: u }));
    }
  }, [searchParams]);

  // Group consecutive `inRow: true` fields in pairs so desktop displays clean 2-column rows
  const rows: FormFieldDef[][] = [];
  let i = 0;
  while (i < form.fields.length) {
    const cur = form.fields[i];
    const next = form.fields[i + 1];
    if (cur.inRow && next && next.inRow) {
      rows.push([cur, next]);
      i += 2;
    } else {
      rows.push([cur]);
      i += 1;
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const el = formRef.current;
    if (el && !el.checkValidity()) {
      el.reportValidity();
      return;
    }

    const lines: string[] = [
      form.greet || "مرحبا Edugate، أريد التقديم للدراسة.",
    ];
    for (const field of form.fields) {
      const val = (values[field.name] ?? (field.tag === "select" ? field.options?.[0]?.value || "" : "")).trim();
      if (val) {
        lines.push(`${field.label}: ${val}`);
      }
    }
    const text = lines.join("\n");
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    setSubmitted({ url, text });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = submitted.text;
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155] placeholder:text-slate-400 transition-colors focus:border-[#16325C] focus:bg-white focus:outline-none dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:placeholder:text-slate-500 dark:focus:border-[#F59E0B]";

  const renderField = (field: FormFieldDef) => (
    <label key={field.name} className="block text-sm font-semibold text-[#16325C] dark:text-[#F8FAFC]">
      <span>
        {field.label}
        {field.required && <span className="ms-1 text-[#B45309] dark:text-[#F59E0B]">*</span>}
      </span>
      {field.tag === "select" ? (
        <select
          name={field.name}
          id={field.id || undefined}
          required={field.required}
          value={values[field.name] ?? field.options?.[0]?.value ?? ""}
          onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
          className={`${inputClass} cursor-pointer`}
        >
          {(field.options || []).map((opt, oi) => (
            <option key={oi} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.tag === "textarea" ? (
        <textarea
          name={field.name}
          id={field.id || undefined}
          rows={field.rows || 3}
          required={field.required}
          placeholder={field.placeholder}
          value={values[field.name] || ""}
          onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
          className={inputClass}
        />
      ) : (
        <input
          type={field.type || "text"}
          name={field.name}
          id={field.id || undefined}
          required={field.required}
          placeholder={field.placeholder}
          value={values[field.name] || ""}
          onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
          className={inputClass}
        />
      )}
    </label>
  );

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-[#1E293B] dark:bg-[#111C33] sm:p-8"
    >
      {rows.map((row, rIdx) => (
        <div
          key={rIdx}
          className={row.length === 2 ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : ""}
        >
          {row.map(renderField)}
        </div>
      ))}

      <Button type="submit" variant="amber" size="lg" className="mt-2 w-full">
        <MessageCircle className="h-5 w-5" />
        <span>{form.submitLabel}</span>
      </Button>

      {form.note && (
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{form.note}</p>
      )}

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-slate-200"
        >
          <p className="font-medium text-[#16325C] dark:text-[#F8FAFC]">{feedback.confirm}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={submitted.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#15803D]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#16325C] hover:bg-slate-50 dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:hover:bg-[#172542] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "✓" : feedback.copy}</span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
