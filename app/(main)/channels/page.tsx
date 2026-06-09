"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { CheckCircle, ChevronDown, ChevronUp, RefreshCw, Wifi } from "lucide-react";

const channels = [
  {
    name: "Shopify",
    status: "Connected",
    orders: 342,
    lastSync: "2 min ago",
    color: "text-green-700",
    bg: "bg-green-50",
    border: "border-green-200",
    dot: "bg-green-500",
    badge: "bg-green-100 text-green-800",
  },
  {
    name: "Daraz",
    status: "Connected",
    orders: 198,
    lastSync: "5 min ago",
    color: "text-orange-700",
    bg: "bg-orange-50",
    border: "border-orange-200",
    dot: "bg-orange-500",
    badge: "bg-orange-100 text-orange-800",
  },
  {
    name: "WooCommerce",
    status: "Connected",
    orders: 89,
    lastSync: "12 min ago",
    color: "text-purple-700",
    bg: "bg-purple-50",
    border: "border-purple-200",
    dot: "bg-purple-500",
    badge: "bg-purple-100 text-purple-800",
  },
  {
    name: "Wholesale Desk",
    status: "Active",
    orders: 45,
    lastSync: "Manual entries",
    color: "text-slate-700",
    bg: "bg-slate-50",
    border: "border-slate-200",
    dot: "bg-blue-500",
    badge: "bg-slate-100 text-slate-700",
  },
];

const liveOrders = [
  { id: "#ORD-4821", channel: "Shopify",      customer: "Hira Baig",     items: 3,  status: "Packed",     time: "10:42:31" },
  { id: "#ORD-1093", channel: "Daraz",         customer: "Usman Tariq",   items: 1,  status: "Processing", time: "10:41:18" },
  { id: "#ORD-0782", channel: "WooCommerce",   customer: "Sara Ali",      items: 2,  status: "Shipped",    time: "10:40:55" },
  { id: "#ORD-4820", channel: "Shopify",       customer: "Bilal Khan",    items: 5,  status: "Processing", time: "10:39:12" },
  { id: "#ORD-4819", channel: "Daraz",         customer: "Fatima Noor",   items: 1,  status: "Packed",     time: "10:38:45" },
  { id: "#ORD-0044", channel: "Wholesale Desk",customer: "Metro Cash",    items: 24, status: "Processing", time: "10:37:30" },
  { id: "#ORD-4818", channel: "Shopify",       customer: "Ahmed Raza",    items: 2,  status: "Shipped",    time: "10:36:05" },
  { id: "#ORD-1092", channel: "Daraz",         customer: "Zara Hussain",  items: 3,  status: "Shipped",    time: "10:34:50" },
  { id: "#ORD-0781", channel: "WooCommerce",   customer: "Kamran Sheikh", items: 1,  status: "Packed",     time: "10:33:22" },
  { id: "#ORD-4817", channel: "Shopify",       customer: "Mariam Waqar",  items: 4,  status: "Processing", time: "10:32:10" },
  { id: "#ORD-1091", channel: "Daraz",         customer: "Omer Farooq",   items: 2,  status: "Shipped",    time: "10:31:05" },
  { id: "#ORD-0043", channel: "Wholesale Desk",customer: "Naheed Traders",items: 18, status: "Packed",     time: "10:30:47" },
  { id: "#ORD-4816", channel: "Shopify",       customer: "Neha Ansari",   items: 1,  status: "Shipped",    time: "10:29:33" },
  { id: "#ORD-0780", channel: "WooCommerce",   customer: "Ali Hassan",    items: 2,  status: "Processing", time: "10:28:15" },
  { id: "#ORD-1090", channel: "Daraz",         customer: "Sana Butt",     items: 1,  status: "Processing", time: "10:27:02" },
];

const webhookLogs = [
  "[10:42:31] Shopify → Order #4821 received | Items: 3 | Total: PKR 4,200",
  "[10:41:18] Daraz → Order #1093 received | Items: 1 | Total: PKR 890",
  "[10:40:55] WooCommerce → Order #782 status update → Shipped",
  "[10:39:12] Shopify → Order #4820 received | Items: 5 | Total: PKR 7,450",
  "[10:38:45] Daraz → Order #4819 received | Items: 1 | Total: PKR 1,200",
  "[10:37:30] Wholesale → Manual entry #44 logged | Items: 24 | Total: PKR 38,400",
  "[10:36:05] Shopify → Order #4818 status update → Shipped",
  "[10:34:50] Daraz → Payout settled | Amount: PKR 17,100",
];

const statusConfig: Record<string, string> = {
  Shipped:    "bg-green-50 text-green-700 border border-green-200",
  Processing: "bg-amber-50 text-amber-700 border border-amber-200",
  Packed:     "bg-blue-50 text-blue-700 border border-blue-200",
};

const channelBadge: Record<string, string> = {
  Shopify: "bg-green-100 text-green-800",
  Daraz: "bg-orange-100 text-orange-800",
  WooCommerce: "bg-purple-100 text-purple-800",
  "Wholesale Desk": "bg-slate-100 text-slate-700",
};

export default function ChannelsPage() {
  const [logsOpen, setLogsOpen] = useState(true);
  const [lastUpdated] = useState("just now");

  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <Header title="Channels" subtitle="Live order feed and channel health" />
      <main className="flex-1 p-6 space-y-5">

        {/* Channel Cards */}
        <div className="grid grid-cols-4 gap-4">
          {channels.map((ch, i) => (
            <div key={ch.name} className={`bg-white border rounded-xl p-4 animate-fade-in-up ${ch.border}`} style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${ch.dot} animate-pulse`} />
                  <span className={`text-[12px] font-semibold px-2 py-0.5 rounded-full ${ch.badge}`}>{ch.status}</span>
                </div>
                <Wifi size={14} className={ch.color} />
              </div>
              <h3 className="text-[15px] font-bold text-slate-800 mb-1">{ch.name}</h3>
              <p className="text-[22px] font-bold text-slate-900 tracking-tight">{ch.orders}</p>
              <p className="text-[12px] text-slate-400 mt-0.5">orders synced</p>
              <p className="text-[11.5px] text-slate-400 mt-2 flex items-center gap-1">
                <RefreshCw size={10} /> Last sync: {ch.lastSync}
              </p>
            </div>
          ))}
        </div>

        {/* Live Order Feed */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800">Live Order Feed</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Last updated: <span className="text-green-600 font-medium">{lastUpdated}</span></p>
            </div>
            <div className="flex items-center gap-2">
              <span className="live-dot" />
              <span className="text-[12px] text-slate-500">Live</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["Order ID", "Channel", "Customer", "Items", "Status", "Time"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {liveOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 font-mono text-[12px] text-slate-700 font-medium">{order.id}</td>
                    <td className="px-5 py-3">
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-medium ${channelBadge[order.channel]}`}>{order.channel}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-700">{order.customer}</td>
                    <td className="px-5 py-3 text-slate-600">{order.items}</td>
                    <td className="px-5 py-3">
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-medium ${statusConfig[order.status]}`}>{order.status}</span>
                    </td>
                    <td className="px-5 py-3 font-mono text-[12px] text-slate-400">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Webhook Logs */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-3 overflow-hidden">
          <button
            onClick={() => setLogsOpen((v) => !v)}
            className="w-full flex items-center justify-between px-5 py-4 border-b border-slate-100 hover:bg-slate-50 transition-colors text-left"
          >
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800">Webhook Event Log</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Incoming webhook events from all channels</p>
            </div>
            <span className="text-slate-400">
              {logsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </button>

          {logsOpen && (
            <div className="bg-[#0F172A] p-4 animate-fade-in">
              <div className="space-y-1.5 font-mono text-[12px]">
                {webhookLogs.map((log, i) => {
                  const isShopify = log.includes("Shopify");
                  const isDaraz = log.includes("Daraz");
                  const isWoo = log.includes("WooCommerce");
                  const isWholesale = log.includes("Wholesale");
                  const color = isShopify ? "text-green-400" : isDaraz ? "text-orange-400" : isWoo ? "text-purple-400" : isWholesale ? "text-slate-400" : "text-slate-300";
                  return (
                    <div key={i} className={`${color} leading-relaxed`} style={{ animationDelay: `${i * 0.04}s` }}>
                      <span className="text-slate-600">{log.slice(0, 11)}</span>
                      {log.slice(11)}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
