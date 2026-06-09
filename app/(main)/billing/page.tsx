"use client";

import { useState } from "react";
import Header from "@/components/Header";
import KPICard from "@/components/KPICard";
import { FileText, Clock, Package, Weight, Printer, CheckCircle, Trash2 } from "lucide-react";

const b2bRows = [
  { client: "Metro Cash & Carry", invoice: "INV-2291", amount: "PKR 124,500", due: "2026-06-10", daysOver: 1,  status: "Overdue" },
  { client: "Naheed Traders",     invoice: "INV-2288", amount: "PKR 38,400",  due: "2026-06-15", daysOver: 0,  status: "Pending" },
  { client: "Al-Fatah",           invoice: "INV-2281", amount: "PKR 87,200",  due: "2026-05-30", daysOver: 10, status: "Overdue" },
  { client: "Carrefour",          invoice: "INV-2276", amount: "PKR 245,000", due: "2026-06-20", daysOver: 0,  status: "Pending" },
  { client: "Chase Up",           invoice: "INV-2259", amount: "PKR 61,800",  due: "2026-05-15", daysOver: 25, status: "Overdue" },
  { client: "HKB",                invoice: "INV-2244", amount: "PKR 33,200",  due: "2026-04-30", daysOver: 40, status: "Paid" },
  { client: "Imtiaz Super Mkt",   invoice: "INV-2238", amount: "PKR 72,000",  due: "2026-06-18", daysOver: 0,  status: "Pending" },
  { client: "Reliance Traders",   invoice: "INV-2231", amount: "PKR 19,600",  due: "2026-06-05", daysOver: 4,  status: "Paid" },
];

const initialQueue = [
  { id: "#ORD-4821", items: 3,  weight: 1.8, destination: "Lahore" },
  { id: "#ORD-4819", items: 2,  weight: 0.9, destination: "Karachi" },
  { id: "#ORD-4815", items: 4,  weight: 2.4, destination: "Islamabad" },
  { id: "#ORD-4812", items: 1,  weight: 0.4, destination: "Faisalabad" },
  { id: "#ORD-4808", items: 7,  weight: 3.1, destination: "Rawalpindi" },
  { id: "#ORD-4804", items: 2,  weight: 1.2, destination: "Multan" },
];

const statusConfig: Record<string, string> = {
  Paid:    "bg-green-50 text-green-700 border border-green-200",
  Pending: "bg-amber-50 text-amber-700 border border-amber-200",
  Overdue: "bg-red-50 text-red-700 border border-red-200",
};

export default function BillingPage() {
  const [queue, setQueue] = useState(initialQueue);
  const [toast, setToast] = useState<string | null>(null);
  const [receiptVisible, setReceiptVisible] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function markPacked(id: string) {
    setQueue((q) => q.filter((o) => o.id !== id));
    showToast(`${id} marked as packed and removed from queue`);
  }

  function generateReceipt() {
    setReceiptVisible(true);
    showToast("Receipt generated for Order #ORD-4821");
  }

  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <Header title="Billing & Fulfillment" subtitle="Receipts, B2B invoicing, and packing queue" />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-[13px] px-4 py-3 rounded-xl shadow-xl animate-fade-in-up flex items-center gap-2">
          <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
          {toast}
        </div>
      )}

      <main className="flex-1 p-6 space-y-5">

        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-4">
          <KPICard label="Receipts Generated Today" value="84"  icon={FileText}  iconColor="text-[#2563EB]" iconBg="bg-blue-50"   index={0} />
          <KPICard label="Pending B2B Invoices"     value="12"  icon={Clock}     iconColor="text-amber-600" iconBg="bg-amber-50" index={1} />
          <KPICard label="Bulk Packing Queue"        value={`${queue.length}`} icon={Package} iconColor="text-purple-600" iconBg="bg-purple-50" index={2} />
          <KPICard label="Custom Weights Logged"    value="41"  icon={Weight}    iconColor="text-green-600" iconBg="bg-green-50"  index={3} />
        </div>

        <div className="grid grid-cols-2 gap-5">

          {/* Thermal Receipt */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-800">Thermal Receipt Preview</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">80mm thermal format</p>
              </div>
              <div className="flex gap-2">
                <button onClick={generateReceipt} className="px-3 py-1.5 bg-[#2563EB] text-white text-[12.5px] font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
                  <FileText size={12} /> Generate
                </button>
                <button onClick={() => window.print()} className="px-3 py-1.5 border border-slate-200 text-slate-600 text-[12.5px] font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5">
                  <Printer size={12} /> Print
                </button>
              </div>
            </div>

            <div id="thermal-receipt" className="mx-auto w-56 bg-white border border-dashed border-slate-300 rounded-lg p-4 font-mono text-[11px] text-slate-800 shadow-sm">
              <div className="text-center mb-2">
                <p className="font-bold text-[13px] tracking-widest">WARESUITE</p>
                <p className="text-slate-400">==================</p>
              </div>
              <p>Order: <strong>#ORD-4821</strong></p>
              <p>Date: 2026-06-09</p>
              <p className="text-slate-400">==================</p>
              <div className="space-y-1 my-1">
                <div className="flex justify-between"><span>Earbuds Pro x2</span><span>PKR 800</span></div>
                <div className="flex justify-between"><span>USB-C Hub  x1</span><span>PKR 450</span></div>
              </div>
              <p className="text-slate-400">==================</p>
              <div className="space-y-0.5 mt-1">
                <div className="flex justify-between"><span>Subtotal:</span><span>PKR 1,250</span></div>
                <div className="flex justify-between"><span>Shipping:</span><span>PKR 150</span></div>
                <div className="flex justify-between font-bold mt-1"><span>TOTAL:</span><span>PKR 1,400</span></div>
              </div>
              <p className="text-slate-400 mt-2">==================</p>
              <p className="text-center text-slate-500 mt-1">Thank you!</p>
              {receiptVisible && (
                <div className="mt-2 pt-2 border-t border-dashed border-slate-300 text-center">
                  <p className="text-[10px] text-green-600 font-semibold">✓ GENERATED {new Date().toLocaleTimeString()}</p>
                </div>
              )}
            </div>
          </div>

          {/* Packing Queue */}
          <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-3">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-800">Bulk Packing Queue</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">{queue.length} orders pending packing</p>
              </div>
            </div>
            <div className="divide-y divide-slate-50">
              {queue.length === 0 ? (
                <div className="px-5 py-10 text-center text-[13px] text-slate-400">
                  <CheckCircle size={28} className="text-green-400 mx-auto mb-2" />
                  All orders packed!
                </div>
              ) : (
                queue.map((order) => (
                  <div key={order.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Package size={14} className="text-slate-500" />
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-slate-800 font-mono">{order.id}</p>
                        <p className="text-[12px] text-slate-400">
                          {order.items} items · {order.weight} kg · {order.destination}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => markPacked(order.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 text-[12.5px] font-medium rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <CheckCircle size={12} /> Mark Packed
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* B2B Credit Aging Table */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-4">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-[14px] font-semibold text-slate-800">B2B Credit Aging</h3>
            <p className="text-[12px] text-slate-400 mt-0.5">Outstanding invoices and payment status</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["Client", "Invoice #", "Amount", "Due Date", "Days Overdue", "Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b2bRows.map((row) => (
                  <tr key={row.invoice} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-slate-800">{row.client}</td>
                    <td className="px-5 py-3.5 font-mono text-[12px] text-[#2563EB] font-medium">{row.invoice}</td>
                    <td className="px-5 py-3.5 font-mono text-[12px] text-slate-700 font-medium">{row.amount}</td>
                    <td className="px-5 py-3.5 text-slate-600">{row.due}</td>
                    <td className="px-5 py-3.5">
                      {row.daysOver > 0 ? (
                        <span className="text-red-600 font-semibold">{row.daysOver}d</span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-medium ${statusConfig[row.status]}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
