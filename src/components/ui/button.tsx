import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325C]/25 dark:focus-visible:ring-[#F59E0B]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        amber:
          "bg-[#F59E0B] text-[#0F172A] shadow-sm hover:bg-[#D97706] hover:text-white hover:-translate-y-0.5 active:translate-y-0",
        navy:
          "bg-[#16325C] text-white shadow-sm hover:bg-[#1E40AF] hover:-translate-y-0.5 active:translate-y-0 dark:bg-[#1E3A6E] dark:hover:bg-[#254B8F]",
        outline:
          "border border-[#E2E8F0] bg-white text-[#16325C] hover:border-[#1E40AF] hover:bg-[#F8FAFC] hover:text-[#1E40AF] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#F8FAFC] dark:hover:border-[#F59E0B]/60 dark:hover:bg-[#172542]",
        ghostLight:
          "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
        subtle:
          "bg-[#F8FAFC] text-[#16325C] border border-[#E2E8F0] hover:bg-slate-100 dark:bg-[#111C33] dark:text-[#CBD5E1] dark:border-[#1E293B] dark:hover:bg-[#172542]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "amber",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
