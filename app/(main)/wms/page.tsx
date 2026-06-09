"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, ScanLine, X, MapPin, Package, CheckCircle, Clock } from "lucide-react";

const stockData = [
  { sku: "WH-4821", name: "Wireless Earbuds Pro",   zone: "A", aisle: "01", rack: "04", bin: "B2", qty: 120, scanned: "2 min ago" },
  { sku: "WH-3302", name: "Phone Stand Aluminium",  zone: "A", aisle: "02", rack: "01", bin: "A4", qty: 85,  scanned: "18 min ago" },
  { sku: "WH-5510", name: "USB-C Hub 7-Port",       zone: "B", aisle: "03", rack: "02", bin: "C1", qty: 44,  scanned: "1 hr ago" },
  { sku: "WH-7741", name: "Laptop Sleeve 15in",     zone: "B", aisle: "03", rack: "05", bin: "D3", qty: 200, scanned: "2 hr ago" },
  { sku: "WH-2298", name: "Mechanical Keyboard TKL",zone: "A", aisle: "01", rack: "02", bin: "A1", qty: 30,  scanned: "3 hr ago" },
  { sku: "WH-6601", name: "Ring Light 10in",        zone: "C", aisle: "05", rack: "01", bin: "E2", qty: 67,  scanned: "4 hr ago" },
  { sku: "WH-9912", name: "Desk Cable Organiser",   zone: "C", aisle: "06", rack: "03", bin: "F1", qty: 155, scanned: "5 hr ago" },
  { sku: "WH-1147", name: "Mouse Pad XL",           zone: "B", aisle: "04", rack: "06", bin: "B5", qty: 90,  scanned: "6 hr ago" },
  { sku: "WH-8834", name: "Portable Charger 20K",   zone: "A", aisle: "02", rack: "04", bin: "C3", qty: 23,  scanned: "8 hr ago" },
  { sku: "WH-3390", name: "Smart Plug WiFi 4-Pack", zone: "C", aisle: "05", rack: "02", bin: "D1", qty: 178, scanned: "Yesterday" },
];

type BinStatus = "occupied" | "empty" | "reserved";

interface Bin {
  id: string;
  status: BinStatus;
  sku?: string;
  qty?: number;
}

const zones = [
  {
    id: "A", name: "Zone A — Electronics",
    aisles: [
      { id: "01", bins: [
        { id: "A1", status: "occupied" as BinStatus, sku: "WH-2298", qty: 30 },
        { id: "A2", status: "empty" as BinStatus },
        { id: "A3", status: "reserved" as BinStatus },
        { id: "B1", status: "occupied" as BinStatus, sku: "WH-4821", qty: 120 },
        { id: "B2", status: "occupied" as BinStatus, sku: "WH-4821", qty: 120 },
        { id: "B3", status: "empty" as BinStatus },
      ]},
      { id: "02", bins: [
        { id: "A4", status: "occupied" as BinStatus, sku: "WH-3302", qty: 85 },
        { id: "A5", status: "empty" as BinStatus },
        { id: "C3", status: "occupied" as BinStatus, sku: "WH-8834", qty: 23 },
        { id: "C4", status: "empty" as BinStatus },
        { id: "C5", status: "reserved" as BinStatus },
        { id: "C6", status: "empty" as BinStatus },
      ]},
    ],
  },
  {
    id: "B", name: "Zone B — Accessories",
    aisles: [
      { id: "03", bins: [
        { id: "C1", status: "occupied" as BinStatus, sku: "WH-5510", qty: 44 },
        { id: "C2", status: "reserved" as BinStatus },
        { id: "D3", status: "occupied" as BinStatus, sku: "WH-7741", qty: 200 },
        { id: "D4", status: "empty" as BinStatus },
        { id: "D5", status: "empty" as BinStatus },
        { id: "D6", status: "occupied" as BinStatus, sku: "WH-3302", qty: 12 },
      ]},
      { id: "04", bins: [
        { id: "B5", status: "occupied" as BinStatus, sku: "WH-1147", qty: 90 },
        { id: "B6", status: "empty" as BinStatus },
        { id: "E1", status: "reserved" as BinStatus },
        { id: "E2", status: "empty" as BinStatus },
        { id: "E3", status: "occupied" as BinStatus, sku: "WH-9912", qty: 50 },
        { id: "E4", status: "empty" as BinStatus },
      ]},
    ],
  },
  {
    id: "C", name: "Zone C — Bulk Storage",
    aisles: [
      { id: "05", bins: [
        { id: "E2", status: "occupied" as BinStatus, sku: "WH-6601", qty: 67 },
        { id: "D1", status: "occupied" as BinStatus, sku: "WH-3390", qty: 178 },
        { id: "D2", status: "empty" as BinStatus },
        { id: "F3", status: "reserved" as BinStatus },
        { id: "F4", status: "empty" as BinStatus },
        { id: "F5", status: "occupied" as BinStatus, sku: "WH-5510", qty: 22 },
      ]},
      { id: "06", bins: [
        { id: "F1", status: "occupied" as BinStatus, sku: "WH-9912", qty: 155 },
        { id: "F2", status: "empty" as BinStatus },
        { id: "G1", status: "empty" as BinStatus },
        { id: "G2", status: "reserved" as BinStatus },
        { id: "G3", status: "occupied" as BinStatus, sku: "WH-1147", qty: 30 },
        { id: "G4", status: "empty" as BinStatus },
      ]},
    ],
  },
];

const binStatusConfig: Record<BinStatus, { bg: string; border: string; label: string }> = {
  occupied: { bg: "bg-blue-100", border: "border-blue-300", label: "Occupied" },
  empty:    { bg: "bg-slate-100", border: "border-slate-200", label: "Empty" },
  reserved: { bg: "bg-amber-100", border: "border-amber-300", label: "Reserved" },
};

export default function WMSPage() {
  const [search, setSearch] = useState("");
  const [expandedZone, setExpandedZone] = useState<string | null>("A");
  const [selectedBin, setSelectedBin] = useState<Bin & { zone: string; aisle: string } | null>(null);
  const [scanOpen, setScanOpen] = useState(false);
  const [scanValue, setScanValue] = useState("");
  const [scanResult, setScanResult] = useState<typeof stockData[0] | null>(null);
  const [scanning, setScanning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = stockData.filter(
    (r) => r.sku.toLowerCase().includes(search.toLowerCase()) || r.name.toLowerCase().includes(search.toLowerCase())
  );

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function handleScan() {
    if (!scanValue.trim()) return;
    setScanning(true);
    setTimeout(() => {
      const found = stockData.find((s) => s.sku.toLowerCase() === scanValue.trim().toLowerCase());
      setScanResult(found ?? null);
      setScanning(false);
      if (found) showToast(`Located: ${found.sku} in Zone ${found.zone}, Aisle ${found.aisle}, Bin ${found.bin}`);
      else showToast("SKU not found in system");
    }, 900);
  }

  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <Header title="WMS — Warehouse Topography" subtitle="Interactive bin-location map and stock inventory" />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-[13px] px-4 py-3 rounded-xl shadow-xl animate-fade-in-up flex items-center gap-2">
          <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
          {toast}
        </div>
      )}

      {/* Scan Barcode Modal */}
      {scanOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-[420px] p-6 animate-fade-in-up">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <ScanLine size={17} className="text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-slate-900">Scan Barcode</h3>
                  <p className="text-[12px] text-slate-400">Enter or scan a SKU to locate its bin</p>
                </div>
              </div>
              <button onClick={() => { setScanOpen(false); setScanResult(null); setScanValue(""); }} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="flex gap-2 mb-4">
              <input
                autoFocus
                value={scanValue}
                onChange={(e) => setScanValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleScan()}
                placeholder="e.g. WH-4821"
                className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-[13.5px] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 transition-all font-mono"
              />
              <button
                onClick={handleScan}
                disabled={scanning}
                className="px-4 py-2.5 bg-[#2563EB] text-white rounded-lg text-[13px] font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
              >
                {scanning ? "Scanning…" : "Locate"}
              </button>
            </div>

            {scanResult && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 animate-fade-in-up">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={14} className="text-[#2563EB]" />
                  <span className="text-[12.5px] font-semibold text-blue-800">Bin Located</span>
                </div>
                <p className="text-[13px] text-slate-700 font-mono mb-1">
                  Zone <strong>{scanResult.zone}</strong> → Aisle <strong>{scanResult.aisle}</strong> → Rack <strong>{scanResult.rack}</strong> → Bin <strong>{scanResult.bin}</strong>
                </p>
                <p className="text-[12.5px] text-slate-600">{scanResult.name}</p>
                <div className="flex gap-4 mt-2">
                  <span className="text-[12px] text-slate-500">SKU: <span className="font-mono text-slate-700">{scanResult.sku}</span></span>
                  <span className="text-[12px] text-slate-500">Qty: <span className="font-semibold text-slate-700">{scanResult.qty}</span></span>
                </div>
              </div>
            )}

            {scanResult === null && scanValue && !scanning && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-[13px] text-red-700">
                SKU not found. Try: WH-4821, WH-3302, WH-5510…
              </div>
            )}

            <p className="text-[11.5px] text-slate-400 mt-3">Try: WH-4821 · WH-3302 · WH-5510 · WH-7741</p>
          </div>
        </div>
      )}

      <main className="flex-1 p-6 space-y-6">

        {/* Zone Map */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800">Warehouse Zone Map</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Click a zone to expand aisles and bins</p>
            </div>
            <div className="flex items-center gap-4 text-[12px]">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-100 border border-blue-300 inline-block" /> Occupied</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-100 border border-slate-200 inline-block" /> Empty</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-300 inline-block" /> Reserved</span>
            </div>
          </div>

          <div className="p-5 space-y-3">
            {zones.map((zone) => (
              <div key={zone.id} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedZone(expandedZone === zone.id ? null : zone.id)}
                  className="w-full flex items-center justify-between px-4 py-3.5 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center text-white text-[12px] font-bold">
                      {zone.id}
                    </div>
                    <span className="text-[13.5px] font-semibold text-slate-800">{zone.name}</span>
                    <span className="text-[12px] text-slate-400">— {zone.aisles.length} aisles</span>
                  </div>
                  <span className="text-[12px] text-[#2563EB] font-medium">
                    {expandedZone === zone.id ? "Collapse ▲" : "Expand ▼"}
                  </span>
                </button>

                {expandedZone === zone.id && (
                  <div className="p-4 grid grid-cols-2 gap-4 animate-fade-in">
                    {zone.aisles.map((aisle) => (
                      <div key={aisle.id} className="border border-slate-200 rounded-lg p-3">
                        <p className="text-[12px] font-semibold text-slate-600 mb-2">Aisle {aisle.id}</p>
                        <div className="grid grid-cols-6 gap-1.5">
                          {aisle.bins.map((bin) => {
                            const cfg = binStatusConfig[bin.status];
                            return (
                              <button
                                key={bin.id}
                                onClick={() => setSelectedBin({ ...bin, zone: zone.id, aisle: aisle.id })}
                                title={`Bin ${bin.id}: ${cfg.label}${bin.sku ? ` — ${bin.sku}` : ""}`}
                                className={`w-full aspect-square rounded-md border text-[9px] font-bold flex items-center justify-center transition-all hover:scale-110 hover:shadow-sm ${cfg.bg} ${cfg.border} text-slate-600`}
                              >
                                {bin.id}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bin Detail */}
        {selectedBin && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 animate-fade-in-up flex items-start justify-between">
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[13.5px] font-semibold text-slate-800">
                  Zone {selectedBin.zone} → Aisle {selectedBin.aisle} → Bin {selectedBin.id}
                </p>
                {selectedBin.sku ? (
                  <p className="text-[13px] text-slate-600 mt-0.5">
                    SKU: <span className="font-mono font-medium">{selectedBin.sku}</span> · Qty: <strong>{selectedBin.qty}</strong>
                  </p>
                ) : (
                  <p className="text-[13px] text-slate-500 mt-0.5">{binStatusConfig[selectedBin.status].label}</p>
                )}
              </div>
            </div>
            <button onClick={() => setSelectedBin(null)} className="p-1.5 hover:bg-blue-100 rounded-lg text-blue-400 transition-colors">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Stock Location Table */}
        <div className="bg-white border border-slate-200 rounded-xl animate-fade-in-up stagger-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800">Stock Location Index</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">{filtered.length} items</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-[13px] text-slate-400 bg-slate-50 w-56">
                <Search size={13} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search SKU or product…"
                  className="bg-transparent outline-none flex-1 text-slate-700 placeholder:text-slate-400 text-[13px]"
                />
              </div>
              <button
                onClick={() => setScanOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 bg-[#2563EB] text-white text-[13px] font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ScanLine size={14} />
                Scan Barcode
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {["SKU", "Product Name", "Zone", "Aisle", "Rack", "Bin", "Qty", "Last Scanned"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr key={row.sku} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-[12px] text-[#2563EB] font-medium">{row.sku}</td>
                    <td className="px-5 py-3.5 text-slate-700 font-medium">{row.name}</td>
                    <td className="px-5 py-3.5">
                      <span className="w-6 h-6 rounded-md bg-[#2563EB] text-white text-[11px] font-bold flex items-center justify-center">{row.zone}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[12px] text-slate-600">{row.aisle}</td>
                    <td className="px-5 py-3.5 font-mono text-[12px] text-slate-600">{row.rack}</td>
                    <td className="px-5 py-3.5 font-mono text-[12px] text-slate-600">{row.bin}</td>
                    <td className="px-5 py-3.5">
                      <span className={`font-semibold ${row.qty < 30 ? "text-red-600" : "text-slate-700"}`}>{row.qty}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-400 text-[12px] flex items-center gap-1.5">
                      <Clock size={11} />
                      {row.scanned}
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
