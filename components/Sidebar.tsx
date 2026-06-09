"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Warehouse,
  GitBranch,
  Receipt,
  BookOpen,
  Package,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard",  icon: LayoutDashboard },
  { href: "/wms",       label: "WMS",         icon: Warehouse },
  { href: "/channels",  label: "Channels",    icon: GitBranch },
  { href: "/billing",   label: "Billing",     icon: Receipt },
  { href: "/ledger",    label: "Ledger",      icon: BookOpen },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-[220px] min-w-[220px] bg-[#0F172A] text-white h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/10">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#2563EB]">
          <Package size={16} className="text-white" />
        </div>
        <span className="text-[15px] font-semibold tracking-tight">WareSuite</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all group ${
                active
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-white/8"
              }`}
            >
              <Icon size={15} className={active ? "text-white" : "text-slate-500 group-hover:text-slate-300"} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight size={13} className="text-white/60" />}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-[12px] font-bold text-white flex-shrink-0">
            AU
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-white truncate">Admin User</p>
            <p className="text-[11px] text-slate-500 truncate">admin@waresuite.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
