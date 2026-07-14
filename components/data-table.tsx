"use client";

import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui";
import type { Shipment } from "@/types/logistics";

export function ShipmentTable({ data }: { data: Shipment[] }) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Shipment | null>(null);
  const filteredData = useMemo(() => statusFilter === "All" ? data : data.filter((shipment) => shipment.status === statusFilter), [data, statusFilter]);
  const columns = useMemo<ColumnDef<Shipment>[]>(
    () => [
      { accessorKey: "id", header: "Shipment ID" },
      { accessorKey: "client", header: "Client" },
      { accessorKey: "material", header: "Material" },
      { accessorKey: "vehicle", header: "Vehicle" },
      { accessorKey: "driver", header: "Driver" },
      { accessorKey: "destination", header: "Destination" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => {
          const status = getValue<string>();
          return <Badge tone={status === "Delivered" ? "green" : status === "Delayed" ? "red" : status === "Pending" ? "amber" : "blue"}>{status}</Badge>;
        },
      },
      {
        accessorKey: "paymentStatus",
        header: "Payment",
        cell: ({ getValue }) => {
          const status = getValue<string>();
          return <Badge tone={status === "Paid" ? "green" : status === "Overdue" ? "red" : "amber"}>{status}</Badge>;
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
          <Search className="h-4 w-4 text-slate-400" />
          <input value={globalFilter} onChange={(event) => setGlobalFilter(event.target.value)} placeholder="Search shipments, clients, vehicles..." className="w-full bg-transparent text-sm outline-none" />
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold dark:border-white/10 dark:bg-slate-900" aria-label="Filter shipments by status">
            {["All", "Pending", "Dispatched", "In Transit", "Delayed", "Delivered"].map((status) => <option key={status}>{status}</option>)}
          </select>
          <button onClick={() => window.alert("HyperTron Logistics Pvt. Ltd. demo: CSV export prepared for visible shipment rows.")} className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-950">CSV Export</button>
          <button onClick={() => window.print()} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold dark:border-white/10">PDF Export</button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-white/10">
        <table className="min-w-[960px] w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500 dark:bg-white/5">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-4">{flexRender(header.column.columnDef.header, header.getContext())}</th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t border-slate-100 transition hover:bg-blue-50/50 dark:border-white/10 dark:hover:bg-white/5">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} onClick={() => setSelected(row.original)} className="cursor-pointer px-4 py-4 font-medium text-slate-700 dark:text-slate-200">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
        <div className="flex gap-2">
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="rounded-xl border border-slate-200 px-3 py-2 disabled:opacity-40 dark:border-white/10">Previous</button>
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="rounded-xl border border-slate-200 px-3 py-2 disabled:opacity-40 dark:border-white/10">Next</button>
        </div>
      </div>
      {selected && (
        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black">{selected.id} delivery timeline</h3>
              <p className="mt-1 text-sm text-slate-500">{selected.client} · {selected.material} · {selected.pickup} to {selected.destination}</p>
            </div>
            <button onClick={() => setSelected(null)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold dark:border-white/10">Close</button>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <p className="rounded-2xl bg-slate-50 p-4 text-sm font-bold dark:bg-white/5">Driver: {selected.driver}<br /><span className="text-slate-500">{selected.phone}</span></p>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm font-bold dark:bg-white/5">Vehicle: {selected.vehicle}<br /><span className="text-slate-500">{selected.weight} tonnes · {selected.distanceRemaining} km remaining</span></p>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm font-bold dark:bg-white/5">Documents<br /><span className="text-slate-500">LR copy · e-way bill · proof of delivery UI</span></p>
          </div>
          <div className="mt-5 overflow-x-auto">
            <div className="flex min-w-[720px] gap-2">
              {selected.timeline.map((step) => (
                <div key={step} className={`flex-1 rounded-2xl p-3 text-center text-xs font-black ${step === selected.status || ["Created", "Scheduled", "Loaded", "Dispatched"].includes(step) ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-500 dark:bg-white/10"}`}>
                  {step}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-500">Notes: {selected.notes}</p>
        </div>
      )}
    </div>
  );
}
