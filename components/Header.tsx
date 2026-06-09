"use client";

import { Bell, Search, RefreshCw } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 flex-shrink-0">
      <div>
        <h1 className="text-[17px] font-semibold text-slate-900">{title}</h1>
        {subtitle && <p className="text-[12.5px] text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-400 w-52">
          <Search size={14} />
          <span>Search...</span>
        </div>
        <button className="relative p-2 rounded-lg hover:bg-slate-50 border border-slate-200 text-slate-500 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
        </button>
        <button className="p-2 rounded-lg hover:bg-slate-50 border border-slate-200 text-slate-500 transition-colors">
          <RefreshCw size={15} />
        </button>
      </div>
    </header>
  );
}
