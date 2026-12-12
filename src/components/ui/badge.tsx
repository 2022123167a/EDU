import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:border-[#1E293B]",
        navy:
          "bg-[#EFF6FF] text-[#16325C] border border-blue-200/70 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800/60",
        amber:
          "bg-amber-50 text-[#16325C] border border-amber-300/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
        public:
          "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60",
        private:
          "bg-amber-50 text-[#16325C] border border-amber-300/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
        qs: "bg-[#16325C] text-[#F59E0B] border border-[#16325C] dark:bg-[#F59E0B] dark:text-[#0F172A] dark:border-[#F59E0B]",
        langEn:
          "bg-sky-50 text-sky-700 border border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60",
        langTr:
          "bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
        langAr:
          "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60",
        savings:
          "bg-emerald-50 text-emerald-700 border border-emerald-200/90 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
