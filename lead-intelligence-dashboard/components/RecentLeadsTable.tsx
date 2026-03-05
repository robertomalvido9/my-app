import { leads, LeadStatus } from '@/lib/data'

const statusConfig: Record<LeadStatus, { label: string; dot: string; text: string; bg: string }> = {
  'Calificado':    { label: 'Calificado',    dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50' },
  'No Calificado': { label: 'No Calificado', dot: 'bg-amber-500',   text: 'text-amber-700',   bg: 'bg-amber-50'   },
  'SPAM':          { label: 'SPAM',          dot: 'bg-rose-500',    text: 'text-rose-600',    bg: 'bg-rose-50'    },
}

const sourceTag: Record<string, string> = {
  'Formularios':    'bg-blue-50 text-blue-700',
  'WhatsApp':       'bg-emerald-50 text-emerald-700',
  'Correo Directo': 'bg-purple-50 text-purple-700',
}

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const colors = [
    'from-[#1d6ae5] to-[#0c2461]',
    'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-emerald-500 to-teal-600',
    'from-sky-500 to-blue-600',
    'from-violet-500 to-indigo-600',
  ]
  const idx = name.charCodeAt(0) % colors.length
  return (
    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${colors[idx]} flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0`}>
      {initials}
    </div>
  )
}

export default function RecentLeadsTable() {
  const recent = [...leads].reverse().slice(0, 10)

  return (
    <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-[#1e293b]">Leads Recientes</h2>
          <p className="text-xs text-[#94a3b8] mt-0.5">Los 10 leads más recientes</p>
        </div>
        <button className="text-xs font-medium text-[#1d6ae5] hover:text-[#1558c0] transition-colors bg-[#1d6ae5]/10 hover:bg-[#1d6ae5]/20 border border-[#1d6ae5]/20 px-3 py-1.5 rounded-lg">
          Ver todos →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#e2e8f0]">
              {['Lead', 'Empresa', 'Canal', 'Área', 'Status', 'Fecha'].map(col => (
                <th key={col} className="pb-3 text-left text-xs font-semibold text-[#94a3b8] uppercase tracking-wider pr-4 last:pr-0">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {recent.map((lead) => {
              const status = statusConfig[lead.status]
              return (
                <tr key={lead.id} className="group hover:bg-[#f8fafc] transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={lead.name} />
                      <div>
                        <p className="text-sm font-medium text-[#1e293b] whitespace-nowrap">{lead.name}</p>
                        <p className="text-xs text-[#94a3b8] truncate max-w-[160px]">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="text-sm text-[#64748b] whitespace-nowrap">{lead.company || '—'}</p>
                    {lead.puesto && <p className="text-xs text-[#94a3b8]">{lead.puesto}</p>}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap ${sourceTag[lead.source] ?? 'bg-[#f1f5f9] text-[#64748b]'}`}>
                      {lead.source}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="text-sm text-[#64748b] whitespace-nowrap">{lead.area || '—'}</p>
                    {lead.solucion && <p className="text-xs text-[#94a3b8]">{lead.solucion}</p>}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${status.text} ${status.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </td>
                  <td className="py-3">
                    <p className="text-xs text-[#94a3b8] whitespace-nowrap">{lead.date}</p>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
