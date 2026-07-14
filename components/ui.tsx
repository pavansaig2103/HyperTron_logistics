import { cn } from "@/lib/utils";
import type React from "react";

export function Badge({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "amber" | "red" | "slate" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-400/20",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/20",
    amber: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-400/20",
    red: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-400/20",
    slate: "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-500/10 dark:text-slate-200 dark:ring-slate-400/20",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1", tones[tone])}>{children}</span>;
}

type CardProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
};

export function Card({ className, children, ...props }: CardProps) {
  return <section className={cn("glass rounded-[1.6rem] p-5", className)} {...props}>{children}</section>;
}

export function SectionTitle({ eyebrow, title, copy }: { eyebrow?: string; title: string; copy?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="mb-2 text-xs font-black uppercase tracking-[0.22em] text-brand-blue">{eyebrow}</p>}
      <h2 className="text-3xl font-black tracking-normal text-slate-950 dark:text-white md:text-5xl">{title}</h2>
      {copy && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{copy}</p>}
    </div>
  );
}
