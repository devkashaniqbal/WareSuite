"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import KPICard from "@/components/KPICard";
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, Upload, CheckCircle, X } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";

const marginData = [
  { month: "Jan", Revenue: 6200000, COGS: 3800000, "Platform Fees": 310000, "Net Margin": 2090000 },
  { month: "Feb", Revenue: 6800000, COGS: 4100000, "Platform Fees": 340000, "Net Margin": 2360000 },
  { month: "Mar", Revenue: 7400000, COGS: 4400000, "Platform Fees": 370000, "Net Margin": 2630000 },
  { month: "Apr", Revenue: 7100000, COGS: 4300000, "Platform Fees": 355000, "Net Margin": 2445000 },
  { month: "May", Revenue: 7900000, COGS: 4700000, "Platform Fees": 395000, "Net Margin": 2805000 },
  { month: "Jun", Revenue: 8420000, COGS: 4900000, "Platform Fees": 420000, "Net Margin": 2240000 },
];

const mockParsedCSV = [
  { date: "2026-06-01", description: "Shopify Payout #SP-2290", amount: "PKR 38,400",  type: "Credit", matched: true  },
  { date: "2026-06-02", description: "Daraz Settlement #DZ-880", amount: "PKR 17,100", type: "Credit", matched: true  },
  { date: "2026-06-03", description: "Platform Fee — Shopify",   amount: "PKR 1,920",  type: "Debit",  matched: true  },
  { date: "2026-06-03", description: "Shopify Payout #SP-2291",  amount: "PKR 39,800", type: "Credit", matched: false },
  { date: "2026-06-04", description: "Courier Charges — TCS",    amount: "PKR 8,400",  type: "Debit",  matched: true  },
  { date: "2026-06-05", description: "Daraz Settlement #DZ-881",  amount: "PKR 17,100", type: "Credit", matched: false },
  { date: "2026-06-06", description: "Platform Fee — WooCommerce",amount: "PKR 890",   type: "Debit",  matched: true  },
  { date: "2026-06-07", description: "Shopify Payout #SP-2292",  amount: "PKR 52,100", type: "Credit", matched: true  },
];

const leaks = [
  {
    id: "SP-2291",
    source: "Shopify",
    desc: "Shopify Payout #SP-2291",
    expected: "PKR 42,000",
    received: "PKR 39,800",
    gap: "PKR 2,200",
  },
  {
    id: "DZ-881",
    source: "Daraz",
    desc: "Daraz Settlement #DZ-881",
    expected: "PKR 18,500",
    received: "PKR 17,100",
    gap: "PKR 1,400",
  },
  {
    id: "WC-441",
    source: "WooCommerce",
    desc: "WooCommerce Payout #WC-441",
    expected: "PKR 8,900",
    received: "PKR 8,240",
    gap: "PKR 660",
  },
];

export default function LedgerPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [parsed, setParsed] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    simulateParse();
  }, []);

  const handleFileChange = useCallback(() => {
    simulateParse();
  }, []);

  function simulateParse() {
    if (loading || parsed) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setParsed(true);
    }, 1500);
  }

  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <Header title="Ledger Audit" subtitle="Financial reconciliation and margin analysis" />
      <main className="flex-1 p-6 space-y-5">

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4">
          <KPICard label="Total Inflows"                  value="PKR 8.42M" change="+6.6%" changeType="up"      icon={TrendingUp}     iconColor="text-green-600"    iconBg="bg-green-50"  index={0} />
          <KPICard label="Total Outflows"                 value="PKR 6.18M" change="+4.1%" changeType="down"    icon={TrendingDown}   iconColor="text-red-600"      iconBg="bg-red-50"    index={1} />
          <KPICard label="Short-Payout Leaks Detected"   value="3"          change="Needs review" changeType="down" icon={AlertTriangle} iconColor="text-amber-600" iconBg="bg-amber-50"  index={2} />
          <KPICard label="Real Net Margin"                value="PKR 2.24M" change="+2.4%" changeType="up"      icon={DollarSign}     iconColor="text-[#2563EB]"    iconBg="bg-blue-50"   index={3} />
        </div>

        <div className="grid grid-cols-2 gap-5">

          {/* CSV Upload */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-2">
            <h3 className="text-[14px] font-semibold text-slate-800 mb-1">Payment Statement Upload</h3>
            <p className="text-[12px] text-slate-400 mb-4">Upload CSV to reconcile payouts automatically</p>

            {!parsed && (
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                  isDragging ? "border-[#2563EB] bg-blue-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <label className="cursor-pointer flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Upload size={20} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-semibold text-slate-700">Drop payment statement CSV here</p>
                    <p className="text-[12px] text-slate-400 mt-0.5">or <span className="text-[#2563EB] underline underline-offset-2">browse files</span></p>
                  </div>
                  <input type="file" accept=".csv" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            )}

            {loading && (
              <div className="py-10 flex flex-col items-center gap-3 animate-fade-in">
                <div className="w-8 h-8 border-[3px] border-[#2563EB] border-t-transparent rounded-full animate-spin" />
                <p className="text-[13px] text-slate-500">Parsing statement…</p>
              </div>
            )}

            {parsed && !loading && (
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle size={15} className="text-green-600" />
                  <span className="text-[13px] font-semibold text-green-700">8 transactions parsed</span>
                  <button onClick={() => setParsed(false)} className="ml-auto text-slate-400 hover:text-slate-600 transition-colors">
                    <X size={14} />
                  </button>
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {["Date", "Description", "Amount", "Type", "Matched"].map((h) => (
                          <th key={h} className="text-left px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {mockParsedCSV.map((row, i) => (
                        <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                          <td className="px-3 py-2 text-slate-500 font-mono">{row.date}</td>
                          <td className="px-3 py-2 text-slate-700 max-w-[160px] truncate">{row.description}</td>
                          <td className="px-3 py-2 font-mono font-medium text-slate-700">{row.amount}</td>
                          <td className="px-3 py-2">
                            <span className={`text-[11px] px-1.5 py-0.5 rounded font-medium ${row.type === "Credit" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                              {row.type}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            {row.matched
                              ? <span className="text-[11px] px-1.5 py-0.5 rounded bg-green-50 text-green-700 font-medium">Yes</span>
                              : <span className="text-[11px] px-1.5 py-0.5 rounded bg-red-50 text-red-700 font-medium">No</span>
                            }
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Leak Detection */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-3">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-red-50 rounded-lg">
                <AlertTriangle size={15} className="text-red-600" />
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-slate-800">Short-Payout Leak Detection</h3>
                <p className="text-[12px] text-slate-400">{leaks.length} discrepancies found</p>
              </div>
            </div>

            <div className="space-y-3">
              {leaks.map((leak) => (
                <div key={leak.id} className="border border-red-200 bg-red-50 rounded-xl p-4 animate-fade-in-up">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={13} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-red-800 truncate">{leak.desc}</p>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <div>
                          <p className="text-[10.5px] text-red-400 uppercase font-semibold">Expected</p>
                          <p className="text-[12.5px] font-mono font-bold text-slate-800">{leak.expected}</p>
                        </div>
                        <div>
                          <p className="text-[10.5px] text-red-400 uppercase font-semibold">Received</p>
                          <p className="text-[12.5px] font-mono font-bold text-slate-800">{leak.received}</p>
                        </div>
                        <div>
                          <p className="text-[10.5px] text-red-500 uppercase font-semibold">Gap</p>
                          <p className="text-[12.5px] font-mono font-bold text-red-700">{leak.gap}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Net Margin Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-4">
          <div className="mb-4">
            <h3 className="text-[14px] font-semibold text-slate-800">Net Margin Breakdown — Last 6 Months</h3>
            <p className="text-[12px] text-slate-400 mt-0.5">Revenue, COGS, Platform Fees, and Net Margin stacked</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={marginData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
              />
              <Tooltip
                contentStyle={{ fontSize: 12, border: "1px solid #E2E8F0", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                formatter={(v) => [`PKR ${(Number(v) / 1000).toFixed(0)}K`, undefined] as [string, undefined]}
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="Revenue"       fill="#BFDBFE" radius={[2, 2, 0, 0]} stackId="a" />
              <Bar dataKey="COGS"          fill="#FCA5A5" radius={[0, 0, 0, 0]} stackId="b" />
              <Bar dataKey="Platform Fees" fill="#FDE68A" radius={[0, 0, 0, 0]} stackId="b" />
              <Bar dataKey="Net Margin"    fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
