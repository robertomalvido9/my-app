import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string
  subtext: string
  icon: LucideIcon
  iconColor: string
  iconBg: string
  trend?: { value: string; positive: boolean }
  large?: boolean
}

export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  iconColor,
  iconBg,
  trend,
  large,
}: StatCardProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm
        ${large ? 'col-span-2' : ''}
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${iconBg}`}>
          <Icon size={18} className={iconColor} />
        </div>
        {trend && (
          <span
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
              trend.positive
                ? 'text-emerald-600 bg-emerald-50'
                : 'text-rose-500 bg-rose-50'
            }`}
          >
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>

      <p className={`font-bold text-[#1e293b] tracking-tight leading-none mb-1 ${large ? 'text-5xl' : 'text-3xl'}`}>
        {value}
      </p>
      <p className="text-sm font-medium text-[#1e293b] mb-0.5">{label}</p>
      <p className="text-xs text-[#94a3b8]">{subtext}</p>
    </div>
  )
}
