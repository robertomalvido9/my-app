'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { leadsBySource, leadsByArea } from '@/lib/data'

const SOURCE_COLORS = ['#1d6ae5', '#0c2461']
const AREA_COLORS   = ['#1d6ae5', '#2563eb', '#60a5fa', '#0c2461', '#93c5fd']

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean
  payload?: { value: number }[]
  label?: string
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#e2e8f0] rounded-lg px-4 py-3 shadow-lg">
        <p className="text-xs text-[#64748b] mb-1">{label}</p>
        <p className="text-lg font-bold text-[#1e293b]">{payload[0].value}</p>
        <p className="text-xs text-[#94a3b8]">leads</p>
      </div>
    )
  }
  return null
}

export default function LeadsBarChart() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {/* By Canal */}
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-semibold text-[#1e293b]">Leads por Canal</h2>
            <p className="text-xs text-[#94a3b8] mt-0.5">Origen de captación</p>
          </div>
          <span className="text-xs font-medium text-[#64748b] bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1 rounded-full">
            2026
          </span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={leadsBySource} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={48}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="source" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {leadsBySource.map((_, i) => (
                <Cell key={i} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {leadsBySource.map((entry, i) => (
            <div key={entry.source} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: SOURCE_COLORS[i] }} />
              <span className="text-xs text-[#64748b]">{entry.source} ({entry.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* By Area */}
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-semibold text-[#1e293b]">Leads por Área</h2>
            <p className="text-xs text-[#94a3b8] mt-0.5">Distribución por área de negocio</p>
          </div>
          <span className="text-xs font-medium text-[#64748b] bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1 rounded-full">
            2026
          </span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={leadsByArea} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={36}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="source" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {leadsByArea.map((_, i) => (
                <Cell key={i} fill={AREA_COLORS[i % AREA_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {leadsByArea.map((entry, i) => (
            <div key={entry.source} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: AREA_COLORS[i] }} />
              <span className="text-xs text-[#64748b]">{entry.source} ({entry.count})</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
