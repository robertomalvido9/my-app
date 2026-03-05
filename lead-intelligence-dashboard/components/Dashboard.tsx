import {
  Users,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  TrendingUp,
  FormInput,
} from 'lucide-react'
import StatCard from './StatCard'
import LeadsBarChart from './LeadsBarChart'
import RecentLeadsTable from './RecentLeadsTable'
import { stats } from '@/lib/data'
import { Search, Bell, CalendarPlus } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Top bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 border-b border-[#e2e8f0] bg-white/90 backdrop-blur-md">
        <div>
          <h1 className="text-lg font-bold text-[#1e293b]">Lead Intelligence</h1>
          <p className="text-xs text-[#94a3b8]">Leads Marketing 2026 · Enero – Febrero</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="text"
              placeholder="Buscar leads..."
              className="w-52 pl-8 pr-3 py-2 text-xs rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors"
            />
          </div>
          <button className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-[#64748b] hover:text-[#1d6ae5] hover:border-[#1d6ae5]/40 transition-all">
            <Bell size={15} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1d6ae5] hover:bg-[#1558c0] transition-colors text-xs font-semibold text-white">
            <CalendarPlus size={14} />
            Agregar Lead
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-8 space-y-6">

        {/* Row 1 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Leads"
            value={String(stats.totalLeads)}
            subtext="Enero – Febrero 2026"
            icon={Users}
            iconColor="text-[#1d6ae5]"
            iconBg="bg-[#1d6ae5]/10"
            large
          />
          <StatCard
            label="Calificados"
            value={String(stats.calificados)}
            subtext="Listos para seguimiento"
            icon={CheckCircle2}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
            trend={{ value: '25%', positive: true }}
          />
          <StatCard
            label="No Calificados"
            value={String(stats.noCalificados)}
            subtext="Requieren revisión"
            icon={XCircle}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
          />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="SPAM"
            value={String(stats.spam)}
            subtext="Descartados automáticamente"
            icon={AlertTriangle}
            iconColor="text-rose-500"
            iconBg="bg-rose-50"
          />
          <StatCard
            label="Tasa de Calificación"
            value={`${stats.calificacionRate}%`}
            subtext="Calificados sobre total"
            icon={TrendingUp}
            iconColor="text-purple-600"
            iconBg="bg-purple-50"
            trend={{ value: '25%', positive: true }}
          />
          <StatCard
            label="Vía Formularios"
            value={String(16)}
            subtext="De 20 leads totales"
            icon={FormInput}
            iconColor="text-sky-600"
            iconBg="bg-sky-50"
          />
        </div>

        {/* Charts */}
        <LeadsBarChart />

        {/* Table */}
        <RecentLeadsTable />
      </div>
    </div>
  )
}
