import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconBg?: string;
  change?: number;
  changeLabel?: string;
  accent?: boolean;
}

export default function StatCard({ label, value, icon: Icon, iconBg = 'bg-slate-100', change, changeLabel, accent }: StatCardProps) {
  const positive = change !== undefined && change >= 0;

  return (
    <div className={`bg-white rounded-xl border p-5 flex flex-col gap-3 shadow-xs hover:shadow-sm transition-shadow ${accent ? 'border-[#D6001C]/20 bg-red-50/30' : 'border-gray-200'}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
          <Icon size={18} className={accent ? 'text-[#D6001C]' : 'text-gray-600'} />
        </div>
      </div>

      <div>
        <p className="text-2xl font-bold text-gray-900">{typeof value === 'number' ? value.toLocaleString() : value}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 mt-1 text-xs font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{positive ? '+' : ''}{change}% {changeLabel ?? 'vs last month'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
