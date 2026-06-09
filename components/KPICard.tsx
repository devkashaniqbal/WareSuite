import { type LucideIcon } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  index?: number;
}

export default function KPICard({
  label,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "text-[#2563EB]",
  iconBg = "bg-blue-50",
  index = 0,
}: KPICardProps) {
  const changeColors = {
    up: "text-green-600 bg-green-50",
    down: "text-red-600 bg-red-50",
    neutral: "text-slate-500 bg-slate-50",
  };

  return (
    <div
      className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${iconBg}`}>
          <Icon size={17} className={iconColor} />
        </div>
        {change && (
          <span className={`text-[11.5px] font-medium px-2 py-0.5 rounded-full ${changeColors[changeType]}`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-[12.5px] text-slate-500 mb-1">{label}</p>
      <p className="text-[22px] font-bold text-slate-900 tracking-tight">{value}</p>
    </div>
  );
}
