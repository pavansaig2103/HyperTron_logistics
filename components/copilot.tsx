"use client";

import { motion } from "framer-motion";
import { Bot, Maximize2, Mic, Minus, Search, Send } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { faqs } from "@/lib/mock-data";

type Message = { role: "user" | "assistant"; text: string };

export function Copilot() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hi, I am the HyperTron Logistics Pvt. Ltd. AI copilot. Ask about shipments, fleet, inventory, invoices, or reports." },
  ]);

  const suggestions = useMemo(() => faqs.slice(0, 5).map((faq) => faq.q), []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  function reply(question: string) {
    const normalized = question.toLowerCase();
    const match = faqs.find((faq) => normalized.includes(faq.q.toLowerCase().split(" ")[0])) ?? faqs[Math.abs(question.length) % faqs.length];
    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setOpen(true);
    setMinimized(false);
    setTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: "assistant", text: match?.a || "HyperTron Logistics Pvt. Ltd. demo copilot could not find an exact match, but dispatch, fleet, invoice, and inventory records are available in the local FAQ engine." }]);
      setTyping(false);
    }, 650);
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-slate-950 px-5 py-4 font-black text-white shadow-2xl transition hover:-translate-y-1 dark:bg-white dark:text-slate-950">
        <Bot className="h-5 w-5" /> AI Assistant
      </button>
    );
  }

  return (
    <motion.aside initial={{ opacity: 0, y: 22, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="glass fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md overflow-hidden rounded-[1.6rem]">
      <header className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-blue text-white"><Bot className="h-5 w-5" /></div>
          <div>
            <p className="font-black">HyperTron AI Copilot</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-300">100 FAQ logistics engine online</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button aria-label="Minimize AI assistant" onClick={() => setMinimized(!minimized)} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-white/10"><Minus className="h-4 w-4" /></button>
          <button aria-label="Close AI assistant" onClick={() => setOpen(false)} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-white/10"><Maximize2 className="h-4 w-4" /></button>
        </div>
      </header>
      {!minimized && (
        <>
          <div className="no-scrollbar max-h-80 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div key={`${message.text}-${index}`} className={message.role === "user" ? "ml-8 rounded-2xl bg-brand-blue p-3 text-sm font-medium text-white" : "mr-8 rounded-2xl bg-slate-100 p-3 text-sm font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"}>
                {message.text}
              </div>
            ))}
            {typing && <div className="mr-8 rounded-2xl bg-slate-100 p-3 text-sm font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">HyperTron AI is typing...</div>}
            <div ref={endRef} />
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 pb-3">
            {suggestions.map((suggestion) => (
              <button key={suggestion} onClick={() => reply(suggestion)} className="shrink-0 rounded-full border border-slate-200 px-3 py-2 text-xs font-bold dark:border-white/10">{suggestion}</button>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (input.trim()) reply(input.trim());
            }}
            className="flex items-center gap-2 border-t border-slate-200 p-4 dark:border-white/10"
          >
            <button type="button" aria-label="Search" onClick={() => input.trim() && reply(input.trim())} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-white/10"><Search className="h-4 w-4" /></button>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask HyperTron AI..." className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
            <button type="button" aria-label="Voice input" onClick={() => window.alert("Demo mode: voice capture UI is ready for future speech integration.")} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-white/10"><Mic className="h-4 w-4" /></button>
            <button aria-label="Send message" className="rounded-xl bg-brand-blue p-2 text-white"><Send className="h-4 w-4" /></button>
          </form>
        </>
      )}
    </motion.aside>
  );
}
