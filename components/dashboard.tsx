"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bell, Bot, Building2, CreditCard, FileText, Home, IndianRupee, Map, Menu, Moon, Package, Receipt, Route, Search, Settings, Sun, Truck, UserRoundCheck, Users, Warehouse, type LucideIcon } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { Area, AreaChart, Bar, BarChart as RechartsBarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BrandLogo } from "@/components/brand-logo";
import { Copilot } from "@/components/copilot";
import { ShipmentTable } from "@/components/data-table";
import { Badge, Card } from "@/components/ui";
import { chartData, clientsData, drivers, inventory, invoices, notifications, shipments, vehicles } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";

const nav: Array<[string, LucideIcon]> = [
  ["Dashboard", Home],
  ["Shipments", Package],
  ["Live Tracking", Map],
  ["Inventory", Warehouse],
  ["Fleet", Truck],
  ["Drivers", UserRoundCheck],
  ["Clients", Users],
  ["Invoices", Receipt],
  ["Payments", CreditCard],
  ["Reports", FileText],
  ["AI Assistant", Bot],
  ["Notifications", Bell],
  ["Settings", Settings],
];

const kpis: Array<[string, string | number, "blue" | "green" | "amber" | "red", LucideIcon, string, string]> = [
  ["Total Shipments", shipments.length, "blue", Package, "Shipments", "+12% this month"],
  ["Deliveries Today", shipments.filter((s) => s.status === "Delivered" && s.dispatchDate.includes("2026")).length || 18, "green", Truck, "Shipments", "live dispatch"],
  ["Deliveries This Week", chartData.reduce((sum, item) => sum + item.deliveries, 0), "blue", BarChart3, "Reports", "weekly route plan"],
  ["In-Transit Shipments", shipments.filter((s) => s.status === "In Transit").length, "blue", Route, "Live Tracking", "GPS visible"],
  ["Pending Dispatches", shipments.filter((s) => s.status === "Pending").length, "amber", Bell, "Shipments", "needs scheduling"],
  ["Delayed Shipments", shipments.filter((s) => s.status === "Delayed").length, "red", Bell, "Shipments", "requires action"],
  ["Active Vehicles", vehicles.filter((v) => v.status === "Active").length, "green", Truck, "Fleet", "on route"],
  ["Available Vehicles", vehicles.filter((v) => v.status === "Idle").length, "amber", Truck, "Fleet", "ready for load"],
  ["Available Drivers", drivers.filter((d) => d.availability === "Available").length, "green", UserRoundCheck, "Drivers", "can assign"],
  ["Warehouse Stock", inventory.reduce((sum, item) => sum + item.available, 0), "blue", Warehouse, "Inventory", "tonnes tracked"],
  ["Revenue", invoices.reduce((sum, invoice) => sum + invoice.total, 0), "green", IndianRupee, "Invoices", "gross billed"],
  ["Outstanding Payments", invoices.reduce((sum, invoice) => sum + invoice.total - invoice.paid, 0), "amber", CreditCard, "Payments", "pending collection"],
];

const materialDistribution = inventory.slice(0, 6).map((item) => ({ name: item.material, value: item.available }));
const palette = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#06B6D4", "#8B5CF6"];

export function Dashboard() {
  const { activeView, setActiveView, darkMode, toggleDarkMode, logout } = useUiStore();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  function demoToast(message: string) {
    window.alert(`HyperTron Logistics Pvt. Ltd. demo: ${message}`);
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white/80 p-4 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80 lg:block">
          <BrandLogo />
          <nav className="mt-8 space-y-1">
            {nav.map(([label, Icon]) => (
              <button key={label} onClick={() => setActiveView(label)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${activeView === label ? "bg-brand-blue text-white shadow-lg shadow-blue-500/20" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"}`}>
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="lg:pl-72">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileMenu((value) => !value)} className="rounded-2xl border border-slate-200 p-3 dark:border-white/10 lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-blue">HyperTron Logistics Pvt. Ltd.</p>
                  <h1 className="text-xl font-black md:text-3xl">{activeView}</h1>
                </div>
              </div>
              <div className="hidden min-w-0 flex-1 max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900 md:flex">
                <Search className="h-4 w-4 text-slate-400" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === "Enter" && search.trim() && demoToast(`global search queued for "${search.trim()}"`)} placeholder="Press CTRL + K to search shipments, vehicles, clients..." className="w-full bg-transparent text-sm outline-none" />
              </div>
              <button onClick={toggleDarkMode} className="rounded-2xl border border-slate-200 p-3 dark:border-white/10" aria-label="Toggle dark mode">{darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
              <button onClick={logout} className="hidden rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950 sm:block">Logout</button>
            </div>
          </header>

          {mobileMenu && (
            <div className="border-b border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950 lg:hidden">
              <div className="grid grid-cols-2 gap-2">
                {nav.map(([label, Icon]) => (
                  <button key={label} onClick={() => { setActiveView(label); setMobileMenu(false); }} className="flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-bold dark:border-white/10">
                    <Icon className="h-4 w-4" /> {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <main className="px-4 py-6 md:px-6">
            <AnimatePresence mode="wait">
              <motion.div key={activeView} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {activeView === "Dashboard" && <DashboardHome />}
                {activeView === "Shipments" && <Module title="Shipment Operations"><ShipmentTable data={shipments} /></Module>}
                {activeView === "Live Tracking" && <Tracking />}
                {activeView === "Inventory" && <Inventory />}
                {activeView === "Fleet" && <Fleet />}
                {activeView === "Drivers" && <Drivers />}
                {activeView === "Clients" && <Clients />}
                {(activeView === "Invoices" || activeView === "Payments") && <Invoices />}
                {activeView === "Reports" && <Reports />}
                {activeView === "AI Assistant" && <Module title="AI Logistics Copilot"><p className="text-slate-600 dark:text-slate-300">Use the floating HyperTron AI assistant to search 100 logistics FAQs, generate summaries, and answer operational questions.</p></Module>}
                {activeView === "Notifications" && <Notifications />}
                {activeView === "Settings" && <SettingsPanel />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/90 p-2 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90 lg:hidden">
          {nav.slice(0, 5).map(([label, Icon]) => (
            <button key={label} onClick={() => setActiveView(label)} className={`grid place-items-center gap-1 rounded-2xl py-2 text-[10px] font-bold ${activeView === label ? "bg-brand-blue text-white" : "text-slate-500"}`}>
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
        <Copilot />
      </div>
    </div>
  );
}

function Module({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-emerald">HyperTron Logistics Pvt. Ltd.</p>
          <h2 className="mt-1 text-2xl font-black">{title}</h2>
        </div>
        <Badge tone="blue">Production-ready mock data</Badge>
      </div>
      {children}
    </Card>
  );
}

function DashboardHome() {
  const { setActiveView } = useUiStore();
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([label, value, tone, Icon, target, trend]) => (
          <Card
            key={label}
            role="button"
            tabIndex={0}
            onClick={() => setActiveView(target)}
            onKeyDown={(event) => event.key === "Enter" && setActiveView(target)}
            className="h-full cursor-pointer transition hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 text-brand-blue dark:bg-white/10"><Icon className="h-4 w-4" /></span>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
              </div>
              <Badge tone={tone as "blue" | "green" | "amber" | "red"}>Live</Badge>
            </div>
            <p className="mt-4 text-3xl font-black">{typeof value === "number" && label === "Revenue" ? formatCurrency(value) : typeof value === "number" ? formatNumber(value) : value}</p>
            <p className="mt-2 text-xs font-bold text-slate-500 dark:text-slate-400">{trend}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Card>
          <h3 className="mb-5 text-xl font-black">Weekly Deliveries & Revenue Trend</h3>
          <div className="h-80">
            <ResponsiveContainer>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="deliveries" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563EB" stopOpacity={0.55} /><stop offset="100%" stopColor="#2563EB" stopOpacity={0.04} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="deliveries" stroke="#2563EB" fill="url(#deliveries)" />
                <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B98122" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="mb-5 text-xl font-black">Material Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={materialDistribution} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110}>
                  {materialDistribution.map((entry, index) => <Cell key={entry.name} fill={palette[index % palette.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Module title="Priority Shipments"><ShipmentTable data={shipments.slice(0, 8)} /></Module>
        <Notifications inline />
      </div>
    </div>
  );
}

function Tracking() {
  return (
    <Module title="Live GPS Tracking">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="relative h-[560px] overflow-hidden rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#e0f2fe,#ecfdf5)] dark:border-white/10 dark:bg-[linear-gradient(135deg,#0f172a,#052e2b)]">
          <div className="absolute inset-0 grid-texture opacity-40" />
          {vehicles.slice(0, 14).map((vehicle, index) => (
            <motion.div key={vehicle.number} animate={{ x: [0, index % 2 ? 24 : -18, 0], y: [0, index % 3 ? -12 : 14, 0] }} transition={{ repeat: Infinity, duration: 5 + (index % 4) }} className="absolute rounded-full bg-white p-2 shadow-xl dark:bg-slate-900" style={{ left: `${8 + (index % 5) * 18}%`, top: `${12 + (index % 4) * 19}%` }} title={vehicle.number}>
              <Truck className={vehicle.status === "Active" ? "h-5 w-5 text-brand-blue" : "h-5 w-5 text-slate-400"} />
            </motion.div>
          ))}
          <p className="absolute bottom-5 left-5 rounded-full bg-white/80 px-4 py-2 text-sm font-black text-slate-700 backdrop-blur dark:bg-slate-950/70 dark:text-white">Interactive India route simulation</p>
        </div>
        <div className="space-y-3">
          {vehicles.slice(0, 8).map((vehicle) => (
            <div key={vehicle.number} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between"><p className="font-black">{vehicle.number}</p><Badge tone={vehicle.status === "Active" ? "green" : vehicle.status === "Idle" ? "amber" : "red"}>{vehicle.status}</Badge></div>
              <p className="mt-2 text-sm text-slate-500">{vehicle.driver} · {vehicle.speed} km/h · ETA {shipments[0].eta}</p>
              <p className="mt-1 text-sm font-semibold">{vehicle.location} → {vehicle.destination}</p>
              <p className="mt-1 text-xs text-slate-500">Shipment {shipments.find((shipment) => shipment.vehicle === vehicle.number)?.id ?? shipments[0].id} · {shipments.find((shipment) => shipment.vehicle === vehicle.number)?.material ?? "Industrial cargo"}</p>
            </div>
          ))}
        </div>
      </div>
    </Module>
  );
}

function Inventory() {
  return (
    <Module title="Warehouse Inventory">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {inventory.map((item) => (
          <div key={item.material} className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between"><h3 className="font-black">{item.material}</h3><Badge tone={item.available < item.minimum ? "red" : "green"}>{item.available < item.minimum ? "Low Stock" : "Ready"}</Badge></div>
            <p className="mt-2 text-sm text-slate-500">{item.warehouse} · {item.supplier}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full bg-brand-emerald" style={{ width: `${Math.min(100, (item.available / (item.available + item.reserved)) * 100)}%` }} /></div>
            <p className="mt-4 text-sm font-bold">Available {formatNumber(item.available)} · Reserved {formatNumber(item.reserved)} · {formatCurrency(item.value)}</p>
          </div>
        ))}
      </div>
    </Module>
  );
}

function Fleet() {
  return (
    <Module title="Fleet Management">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vehicles.map((vehicle) => (
          <div key={vehicle.number} className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between"><h3 className="font-black">{vehicle.number}</h3><Badge tone={vehicle.status === "Active" ? "green" : vehicle.status === "Idle" ? "amber" : "red"}>{vehicle.status}</Badge></div>
            <p className="mt-2 text-sm text-slate-500">{vehicle.type} · {vehicle.capacity} · {vehicle.fuel}</p>
            <p className="mt-4 text-sm font-bold">Driver: {vehicle.driver}</p>
            <p className="text-sm text-slate-500">Utilization {vehicle.utilization}% · Insurance OK · Fitness OK</p>
          </div>
        ))}
      </div>
    </Module>
  );
}

function Drivers() {
  return <Module title="Driver Performance"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{drivers.map((driver) => <Card key={driver.name} className="bg-white dark:bg-white/5"><h3 className="font-black">{driver.name}</h3><p className="mt-2 text-sm text-slate-500">{driver.phone} · {driver.license}</p><p className="mt-4 text-sm font-bold">Vehicle {driver.vehicle}</p><p className="text-sm text-slate-500">{driver.trips} trips · Rating {driver.rating} · Score {driver.score}</p><Badge tone={driver.availability === "Available" ? "green" : driver.availability === "On Trip" ? "blue" : "slate"}>{driver.availability}</Badge></Card>)}</div></Module>;
}

function Clients() {
  return <Module title="Client Revenue"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{clientsData.map((client) => <Card key={client.company} className="bg-white dark:bg-white/5"><Building2 className="h-7 w-7 text-brand-blue" /><h3 className="mt-4 font-black">{client.company}</h3><p className="mt-2 text-sm text-slate-500">{client.gst} · {client.email}</p><p className="mt-4 text-sm font-bold">Revenue {formatCurrency(client.revenue)}</p><p className="text-sm text-slate-500">Outstanding {formatCurrency(client.outstanding)}</p></Card>)}</div></Module>;
}

function Invoices() {
  return <Module title="Invoices & Payments"><div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-white/10"><table className="min-w-[900px] w-full text-left text-sm"><thead className="bg-slate-50 dark:bg-white/5"><tr>{["Invoice", "Shipment", "Client", "Total", "Paid", "Pending", "Due", "Status", "Action"].map((h) => <th key={h} className="px-4 py-4">{h}</th>)}</tr></thead><tbody>{invoices.slice(0, 40).map((invoice) => <tr key={invoice.invoice} className="border-t border-slate-100 dark:border-white/10"><td className="px-4 py-4 font-black">{invoice.invoice}</td><td className="px-4 py-4">{invoice.shipment}</td><td className="px-4 py-4">{invoice.client}</td><td className="px-4 py-4">{formatCurrency(invoice.total)}</td><td className="px-4 py-4">{formatCurrency(invoice.paid)}</td><td className="px-4 py-4">{formatCurrency(invoice.total - invoice.paid)}</td><td className="px-4 py-4">{invoice.dueDate}</td><td className="px-4 py-4"><Badge tone={invoice.status === "Paid" ? "green" : invoice.status === "Overdue" ? "red" : "amber"}>{invoice.status}</Badge></td><td className="px-4 py-4"><button onClick={() => window.print()} className="rounded-xl bg-slate-950 px-3 py-2 text-xs font-bold text-white dark:bg-white dark:text-slate-950">Print / PDF</button></td></tr>)}</tbody></table></div></Module>;
}

function Reports() {
  return <Module title="Reports & Analytics"><div className="grid gap-6 xl:grid-cols-2"><Card><h3 className="mb-5 text-xl font-black">Monthly Revenue</h3><div className="h-72"><ResponsiveContainer><RechartsBarChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#10B981" radius={[10, 10, 0, 0]} /></RechartsBarChart></ResponsiveContainer></div></Card><div className="grid gap-4 sm:grid-cols-2">{["Daily Report", "Weekly Report", "Monthly Report", "Quarterly Report", "Driver Performance", "Fleet Performance", "Revenue", "Inventory", "Client Revenue", "Shipment Analytics"].map((report) => <button key={report} onClick={() => window.alert(`HyperTron Logistics Pvt. Ltd. demo: ${report} export prepared for PDF and Excel.`)} className="rounded-3xl border border-slate-200 bg-white p-6 text-left font-black transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">{report}<p className="mt-2 text-sm font-medium text-slate-500">Export PDF · Export Excel</p></button>)}</div></div></Module>;
}

function Notifications({ inline = false }: { inline?: boolean }) {
  const content = <div className="space-y-3">{notifications.map((note, index) => <div key={note} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5"><div className="flex items-center gap-3"><Bell className="h-5 w-5 text-brand-blue" /><p className="font-bold">{note}</p></div><p className="mt-2 text-xs text-slate-500">{index + 2} minutes ago · HyperTron Logistics Pvt. Ltd.</p></div>)}</div>;
  return inline ? <Card><h3 className="mb-5 text-xl font-black">Notification Center</h3>{content}</Card> : <Module title="Notification Center">{content}</Module>;
}

function SettingsPanel() {
  return <Module title="Settings"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{["Company Profile", "Users", "Roles", "Permissions", "Themes", "Language", "Notifications", "Security", "Dark Mode", "System Preferences"].map((setting) => <Card key={setting} className="bg-white dark:bg-white/5"><Settings className="h-6 w-6 text-brand-blue" /><h3 className="mt-4 font-black">{setting}</h3><p className="mt-2 text-sm text-slate-500">Configure HyperTron Logistics Pvt. Ltd. {setting.toLowerCase()} controls.</p></Card>)}</div></Module>;
}
