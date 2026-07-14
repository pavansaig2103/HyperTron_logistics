import { BrandLogo } from "@/components/brand-logo";

export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="glass w-full max-w-md rounded-[2rem] p-8 text-center">
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <div className="mx-auto mt-8 h-2 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-brand-blue" />
        </div>
        <p className="mt-5 text-sm font-bold text-slate-500 dark:text-slate-300">
          Loading HyperTron Logistics Pvt. Ltd. operations platform
        </p>
      </div>
    </main>
  );
}
