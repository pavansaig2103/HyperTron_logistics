import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 dark:bg-slate-950">
      <section className="glass max-w-lg rounded-[2rem] p-8 text-center">
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <h1 className="mt-8 text-3xl font-black">HyperTron route not found</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
          This demo route is not available. Return to the HyperTron Logistics Pvt. Ltd. operations platform.
        </p>
        <Link href="/" className="mt-6 inline-flex rounded-2xl bg-brand-blue px-5 py-3 font-black text-white">
          Go home
        </Link>
      </section>
    </main>
  );
}
