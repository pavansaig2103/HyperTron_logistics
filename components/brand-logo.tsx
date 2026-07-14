import { Truck } from "lucide-react";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3" aria-label="HyperTron Logistics Pvt. Ltd.">
      <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl premium-gradient text-white shadow-lg">
        <Truck className="absolute h-7 w-7 translate-x-2 translate-y-2 opacity-35" aria-hidden="true" />
        <span className="relative text-sm font-black tracking-normal">HT</span>
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className="text-sm font-black tracking-normal text-slate-950 dark:text-white">HyperTron Logistics Pvt. Ltd.</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Delivering Trust. Driving Excellence.</p>
        </div>
      )}
    </div>
  );
}
