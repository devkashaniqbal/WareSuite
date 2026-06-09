"use client";

import Header from "@/components/Header";
import KPICard from "@/components/KPICard";
import {
  ShoppingCart, CheckCircle, Clock, TrendingUp, ExternalLink,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const orderTrend = [
  { day: "Mon", orders: 980 },
  { day: "Tue", orders: 1120 },
  { day: "Wed", orders: 1045 },
  { day: "Thu", orders: 1340 },
  { day: "Fri", orders: 1480 },
  { day: "Sat", orders: 1190 },
  { day: "Sun", orders: 1284 },
];

const channelData = [
  { channel: "Shopify",    orders: 342, revenue: 890000 },
  { channel: "Daraz",      orders: 198, revenue: 410000 },
  { channel: "WooCommerce",orders: 89,  revenue: 220000 },
  { channel: "Wholesale",  orders: 45,  revenue: 880000 },
];

const recentOrders = [
  { id: "#ORD-4821", channel: "Shopify",     status: "Shipped",    items: 3, total: "PKR 4,200", time: "2 min ago" },
  { id: "#ORD-4820", channel: "Daraz",       status: "Processing", items: 1, total: "PKR 890",   time: "5 min ago" },
  { id: "#ORD-4819", channel: "WooCommerce", status: "Packed",     items: 2, total: "PKR 2,100", time: "9 min ago" },
  { id: "#ORD-4818", channel: "Shopify",     status: "Shipped",    items: 5, total: "PKR 7,450", time: "14 min ago" },
  { id: "#ORD-4817", channel: "Wholesale",   status: "Packed",     items: 12, total: "PKR 18,600","time": "21 min ago" },
  { id: "#ORD-4816", channel: "Daraz",       status: "Processing", items: 1, total: "PKR 1,200", time: "35 min ago" },
  { id: "#ORD-4815", channel: "Shopify",     status: "Shipped",    items: 4, total: "PKR 5,300", time: "48 min ago" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  Shipped:    { label: "Shipped",    className: "bg-green-50 text-green-700 border border-green-200" },
  Processing: { label: "Processing", className: "bg-amber-50 text-amber-700 border border-amber-200" },
  Packed:     { label: "Packed",     className: "bg-blue-50 text-blue-700 border border-blue-200" },
};

const channelColors: Record<string, string> = {
  Shopify: "bg-green-100 text-green-800",
  Daraz: "bg-orange-100 text-orange-800",
  WooCommerce: "bg-purple-100 text-purple-800",
  Wholesale: "bg-slate-100 text-slate-700",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <Header title="Dashboard" subtitle="Monday, June 9, 2026" />
      <main className="flex-1 p-6 space-y-6">

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4">
          <KPICard
            label="Total Orders Today"
            value="1,284"
            change="+12.4%"
            changeType="up"
            icon={ShoppingCart}
            iconColor="text-[#2563EB]"
            iconBg="bg-blue-50"
            index={0}
          />
          <KPICard
            label="Stock Accuracy"
            value="98.7%"
            change="+0.3%"
            changeType="up"
            icon={CheckCircle}
            iconColor="text-green-600"
            iconBg="bg-green-50"
            index={1}
          />
          <KPICard
            label="Pending Fulfillments"
            value="47"
            change="-8"
            changeType="down"
            icon={Clock}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
            index={2}
          />
          <KPICard
            label="Net Margin (Month)"
            value="PKR 2.4M"
            change="+18.2%"
            changeType="up"
            icon={TrendingUp}
            iconColor="text-[#2563EB]"
            iconBg="bg-blue-50"
            index={3}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-800">Orders — Last 7 Days</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">Daily order volume trend</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={orderTrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ fontSize: 12, border: "1px solid #E2E8F0", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                  itemStyle={{ color: "#2563EB" }}
                />
                <Line type="monotone" dataKey="orders" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3, fill: "#2563EB", strokeWidth: 0 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up stagger-3">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-800">Channel Breakdown</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">Orders by channel today</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={channelData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="channel" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ fontSize: 12, border: "1px solid #E2E8F0", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                />
                <Bar dataKey="orders" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-4">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800">Recent Orders</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Latest incoming orders across all channels</p>
            </div>
            <button className="flex items-center gap-1.5 text-[12.5px] text-[#2563EB] hover:text-blue-700 font-medium transition-colors">
              View all <ExternalLink size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left px-5 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Order ID</th>
                  <th className="text-left px-4 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Channel</th>
                  <th className="text-left px-4 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-4 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Items</th>
                  <th className="text-left px-4 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Total</th>
                  <th className="text-left px-4 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-[12px] text-slate-700 font-medium">{order.id}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-medium ${channelColors[order.channel]}`}>
                        {order.channel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-medium ${statusConfig[order.status]?.className}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{order.items}</td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-slate-700 font-medium">{order.total}</td>
                    <td className="px-4 py-3.5 text-slate-400 text-[12px]">{order.time}</td>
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
