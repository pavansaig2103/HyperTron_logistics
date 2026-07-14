"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, Lock, Mail, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { BrandLogo } from "@/components/brand-logo";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  remember: z.boolean().default(true),
});

type LoginForm = z.infer<typeof loginSchema>;

export function LoginPage({ onSubmit, onBack }: { onSubmit: () => void; onBack: () => void }) {
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "ops@hypertronlogistics.in", password: "hypertron", remember: true },
  });

  return (
    <main className="grid min-h-screen overflow-hidden lg:grid-cols-[1fr_0.9fr]">
      <section className="relative hidden bg-slate-950 p-10 text-white lg:block">
        <div className="absolute inset-0 premium-gradient opacity-90" />
        <div className="absolute inset-0 grid-texture opacity-30" />
        <div className="relative flex h-full flex-col justify-between">
          <BrandLogo />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-200">Secure Command Login</p>
            <h1 className="mt-5 text-6xl font-black tracking-normal">HyperTron Logistics Pvt. Ltd. Operations Cloud</h1>
            <p className="mt-6 text-lg leading-8 text-blue-50">Dispatch, fleet, inventory, billing, reports, and AI-assisted decision support from one premium control surface.</p>
          </motion.div>
          <div className="grid grid-cols-3 gap-3">
            {["SOC2-ready UI", "Role Access", "Real-time GPS"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-5 w-5 text-emerald-200" />
                <p className="mt-3 text-sm font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="flex min-h-screen items-center justify-center px-4 py-12">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={form.handleSubmit(onSubmit)}
          className="glass w-full max-w-md rounded-[2rem] p-8"
        >
          <div className="mb-8">
            <BrandLogo />
            <h2 className="mt-8 text-3xl font-black">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Demo mode sign-in for the HyperTron Logistics Pvt. Ltd. command center.</p>
          </div>
          <label className="block text-sm font-bold">Email</label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
            <Mail className="h-4 w-4 text-slate-400" />
            <input {...form.register("email")} className="w-full bg-transparent outline-none" aria-label="Email" />
          </div>
          <label className="mt-5 block text-sm font-bold">Password</label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
            <Lock className="h-4 w-4 text-slate-400" />
            <input {...form.register("password")} type="password" className="w-full bg-transparent outline-none" aria-label="Password" />
            <Eye className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-5 flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300">
              <input type="checkbox" {...form.register("remember")} className="h-4 w-4 rounded border-slate-300" />
              Remember me
            </label>
            <button type="button" onClick={() => window.alert("Demo mode: password reset emails are disabled. Use the prefilled demo credentials.")} className="font-bold text-brand-blue">Forgot password?</button>
          </div>
          <button className="mt-8 w-full rounded-2xl bg-brand-blue px-5 py-3.5 font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5">
            Sign in
          </button>
          <button type="button" onClick={onBack} className="mt-4 w-full rounded-2xl border border-slate-200 px-5 py-3 font-bold dark:border-white/10">
            Back to website
          </button>
        </motion.form>
      </section>
    </main>
  );
}
