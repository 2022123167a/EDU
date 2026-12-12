import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-full bg-amber-50 px-4 py-1 text-sm font-bold text-[#B45309] dark:text-[#F59E0B]">
        404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#16325C]">
        الصفحة غير موجودة
      </h1>
      <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">
        الرابط الذي تبحث عنه غير متاح. يمكنك العودة للصفحة الرئيسية أو تصفح دليل الجامعات.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "amber", size: "md" }))}>
          الرئيسية
        </Link>
        <Link
          href="/universities/"
          className={cn(buttonVariants({ variant: "outline", size: "md" }))}
        >
          دليل الجامعات
        </Link>
      </div>
    </section>
  );
}
