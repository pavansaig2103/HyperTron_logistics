"use client";

import { AlertTriangle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 dark:bg-slate-950">
      <section className="glass max-w-lg rounded-[2rem] p-8 text-center">
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <AlertTriangle className="mx-auto mt-8 h-10 w-10 text-amber-500" />
        <h1 className="mt-5 text-2xl font-black">We could not load this HyperTron workspace.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
          The demo platform hit an unexpected client error. Retry the page without exposing any technical stack details.
        </p>
        <button onClick={reset} className="mt-6 rounded-2xl bg-brand-blue px-5 py-3 font-black text-white">
          Retry
        </button>
      </section>
    </main>
  );
}
