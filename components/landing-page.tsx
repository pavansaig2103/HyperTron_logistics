"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, CheckCircle2, Factory, MapPin, Route, ShieldCheck, Truck, Warehouse, type LucideIcon } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Badge, Card, SectionTitle } from "@/components/ui";

const services: Array<[string, LucideIcon]> = [
  ["Steel Transportation", Truck],
  ["JSW Steel Material Transport", Factory],
  ["Warehouse Logistics", Warehouse],
  ["GPS Vehicle Tracking", Route],
  ["Industrial Supply Chain Solutions", Building2],
  ["Inter-State Transportation", MapPin],
];

export function LandingPage({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-40 border-b border-white/30 bg-white/80 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <BrandLogo />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300 md:flex">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
            <button onClick={onLogin} className="rounded-full bg-slate-950 px-5 py-2.5 text-white shadow-lg transition hover:bg-brand-blue dark:bg-white dark:text-slate-950">
              Client Login
            </button>
          </nav>
          <button onClick={onLogin} className="rounded-full bg-brand-blue px-4 py-2 text-sm font-bold text-white md:hidden">Login</button>
        </div>
      </header>

      <section className="relative min-h-[88vh] overflow-hidden">
        <div className="absolute inset-0 premium-gradient" />
        <div className="absolute inset-0 grid-texture opacity-35" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-white">
            <Badge tone="green">Hyderabad based logistics command center</Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-normal md:text-7xl">HyperTron Logistics Pvt. Ltd.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              Premium fleet management, industrial transportation, dispatch visibility, warehousing, billing, and AI-assisted operations across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onLogin} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-black text-slate-950 shadow-2xl transition hover:scale-[1.02]">
                Launch Platform <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#contact" className="rounded-full border border-white/40 px-6 py-3 font-black text-white backdrop-blur transition hover:bg-white/10">Contact Operations</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="glass rounded-[2rem] p-4">
            <div className="rounded-[1.5rem] bg-slate-950 p-4 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <BrandLogo compact />
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Live Dispatch</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {["100 Shipments", "30 Vehicles", "25 Drivers", "₹2.8Cr Revenue"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-black">{item.split(" ")[0]}</p>
                    <p className="text-sm text-slate-300">{item.substring(item.indexOf(" ") + 1)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-72 rounded-3xl bg-[linear-gradient(135deg,rgba(37,99,235,.45),rgba(16,185,129,.22)),url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" aria-label="Industrial logistics truck visual" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-20">
        <SectionTitle eyebrow="Company Profile" title="Built for heavy cargo, industrial routes, and transparent operations." copy="HyperTron Logistics Pvt. Ltd. specializes in steel, raw materials, construction cargo, warehousing, fleet management, dispatch operations, and real-time shipment tracking for businesses across major Indian states." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Safety First", "Reliability", "Transparency", "Innovation", "Customer Satisfaction", "Operational Excellence"].map((value) => (
            <Card key={value} className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-brand-emerald" />
              <span className="font-bold">{value}</span>
            </Card>
          ))}
        </div>
      </section>

      <section id="services" className="bg-white/60 py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Core Services" title="One platform for transportation, fleet, warehouse, billing, and client visibility." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([label, Icon]) => (
              <Card key={label} className="transition hover:-translate-y-1">
                <Icon className="h-8 w-8 text-brand-blue" />
                <h3 className="mt-5 text-xl font-black">{label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Managed by HyperTron Logistics Pvt. Ltd. with dispatch control, route visibility, and service-level tracking.</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 lg:grid-cols-2">
        <Card>
          <SectionTitle eyebrow="Why Choose Us" title="Technology-led logistics with human accountability." />
          <div className="mt-8 space-y-4">
            {["Real-time dispatch visibility", "Multi-state industrial route expertise", "Invoice, payment, and POD-ready workflows", "AI assistant for fast operational answers"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <ShieldCheck className="h-5 w-5 text-brand-emerald" />
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card id="contact">
          <SectionTitle eyebrow="Contact Us" title="Head Office: Hyderabad, Telangana, India" copy="Operating across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, Maharashtra, Odisha, Chhattisgarh, Gujarat, Madhya Pradesh, and other major Indian states." />
          <div className="mt-8 h-72 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
            <iframe title="HyperTron Logistics Pvt. Ltd. Hyderabad map" className="h-full w-full" loading="lazy" src="https://www.google.com/maps?q=Hyderabad%20Telangana%20India&output=embed" />
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {["Steel material movements have excellent route visibility.", "The HyperTron dashboard made dispatch and billing much faster.", "Reliable steel transportation across southern and western routes."].map((quote, index) => (
            <Card key={quote}>
              <p className="text-lg font-bold leading-8">&ldquo;{quote}&rdquo;</p>
              <p className="mt-5 text-sm text-slate-500">Enterprise Client {index + 1}</p>
            </Card>
          ))}
        </div>
        <footer className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-white/10 md:flex-row md:items-center md:justify-between">
          <BrandLogo />
          <p>Careers | Clients | Privacy | © 2026 HyperTron Logistics Pvt. Ltd.</p>
        </footer>
      </section>
    </main>
  );
}
