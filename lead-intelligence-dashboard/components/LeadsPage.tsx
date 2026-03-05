'use client'

import { useState, useMemo } from 'react'
import {
  Search,
  SlidersHorizontal,
  Download,
  UserPlus,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Users,
  X,
  Mail,
  Building2,
  Phone,
  Calendar,
  Tag,
  Briefcase,
  Globe,
} from 'lucide-react'
import { leads as initialLeads, Lead, LeadStatus, LeadSource } from '@/lib/data'

type SortKey = keyof Pick<Lead, 'name' | 'company' | 'source' | 'status' | 'date' | 'area'>
type SortDir = 'asc' | 'desc'

const PAGE_SIZE = 10

const statusConfig: Record<LeadStatus, { icon: React.ElementType; text: string; bg: string; dot: string }> = {
  'Calificado':    { icon: CheckCircle2,  text: 'text-emerald-700', bg: 'bg-emerald-50', dot: 'bg-emerald-500' },
  'No Calificado': { icon: XCircle,       text: 'text-amber-700',   bg: 'bg-amber-50',   dot: 'bg-amber-500'   },
  'SPAM':          { icon: AlertTriangle, text: 'text-rose-600',    bg: 'bg-rose-50',    dot: 'bg-rose-500'    },
}

const sourceStyle: Record<LeadSource, string> = {
  'Formularios':    'bg-blue-50 text-blue-700 border-blue-200',
  'WhatsApp':       'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Correo Directo': 'bg-purple-50 text-purple-700 border-purple-200',
}

const avatarColors = [
  'from-[#1d6ae5] to-[#0c2461]',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
  'from-emerald-500 to-teal-600',
  'from-sky-500 to-blue-600',
  'from-violet-500 to-indigo-600',
]

function Avatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'lg' }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const color = avatarColors[name.charCodeAt(0) % avatarColors.length]
  const cls = size === 'lg'
    ? 'w-12 h-12 rounded-full text-base font-bold'
    : 'w-8 h-8 rounded-full text-[11px] font-bold'
  return (
    <div className={`${cls} bg-gradient-to-br ${color} flex items-center justify-center text-white flex-shrink-0`}>
      {initials}
    </div>
  )
}

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (sortKey !== col) return <ChevronsUpDown size={13} className="text-[#94a3b8]" />
  return sortDir === 'asc'
    ? <ChevronUp size={13} className="text-[#1d6ae5]" />
    : <ChevronDown size={13} className="text-[#1d6ae5]" />
}

// ── Add Lead Modal ────────────────────────────────────────────────────────────
interface AddLeadModalProps {
  onClose: () => void
  onSubmit: (lead: Lead) => void
  nextId: string
}

function AddLeadModal({ onClose, onSubmit, nextId }: AddLeadModalProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    status: 'Calificado' as LeadStatus,
    source: 'Formularios' as LeadSource,
  })
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  function validate() {
    const e: { name?: string; email?: string } = {}
    if (!form.name.trim()) e.name = 'El nombre es requerido'
    if (!form.email.trim()) e.email = 'El email es requerido'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onSubmit({
      id: nextId,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      status: form.status,
      source: form.source,
      date: new Date().toISOString().slice(0, 10),
      area: '', solucion: '', puesto: '', sector: '',
      telefono: '', vendedor: '', status2: '', solicitud: '',
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e2e8f0]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1d6ae5]/10 flex items-center justify-center">
              <UserPlus size={15} className="text-[#1d6ae5]" />
            </div>
            <h2 className="text-sm font-bold text-[#1e293b]">Agregar Nuevo Lead</h2>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8] hover:text-[#64748b] transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-1.5">
              Nombre <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(err => ({ ...err, name: undefined })) }}
              placeholder="Nombre completo"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border ${errors.name ? 'border-rose-400 bg-rose-50' : 'border-[#e2e8f0]'} text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors`}
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-1.5">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(err => ({ ...err, email: undefined })) }}
              placeholder="correo@empresa.com"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border ${errors.email ? 'border-rose-400 bg-rose-50' : 'border-[#e2e8f0]'} text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors`}
            />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
          </div>

          {/* Company */}
          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-1.5">Empresa</label>
            <input
              type="text"
              value={form.company}
              onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
              placeholder="Nombre de la empresa"
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#e2e8f0] text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors"
            />
          </div>

          {/* Status + Source */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value as LeadStatus }))}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#e2e8f0] text-[#1e293b] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors cursor-pointer bg-white"
              >
                <option value="Calificado">Calificado</option>
                <option value="No Calificado">No Calificado</option>
                <option value="SPAM">SPAM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-1.5">Canal</label>
              <select
                value={form.source}
                onChange={e => setForm(f => ({ ...f, source: e.target.value as LeadSource }))}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#e2e8f0] text-[#1e293b] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors cursor-pointer bg-white"
              >
                <option value="Formularios">Formularios</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Correo Directo">Correo Directo</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-medium rounded-lg border border-[#e2e8f0] text-[#64748b] hover:bg-[#f8fafc] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-[#1d6ae5] hover:bg-[#1558c0] text-white transition-colors"
            >
              Agregar Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Detail Side Panel ─────────────────────────────────────────────────────────
function DetailPanel({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const st = statusConfig[lead.status]

  return (
    <div className="w-[340px] flex-shrink-0 border-l border-[#e2e8f0] bg-white flex flex-col overflow-hidden">
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#e2e8f0] flex-shrink-0">
        <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Detalle del Lead</p>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg hover:bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8] hover:text-[#64748b] transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {/* Identity */}
        <div className="px-5 py-5 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-3 mb-3">
            <Avatar name={lead.name} size="lg" />
            <div>
              <h3 className="text-sm font-bold text-[#1e293b] leading-snug">{lead.name}</h3>
              {lead.puesto && <p className="text-xs text-[#64748b] mt-0.5">{lead.puesto}</p>}
              <span className={`inline-flex items-center gap-1.5 mt-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${st.text} ${st.bg}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                {lead.status}
              </span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-[#94a3b8]">{lead.id}</div>
        </div>

        {/* Fields */}
        <div className="px-5 py-4 space-y-3.5">
          {lead.email && (
            <div className="flex items-start gap-2.5">
              <Mail size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Email</p>
                <p className="text-xs text-[#1e293b] break-all">{lead.email}</p>
              </div>
            </div>
          )}

          {lead.company && (
            <div className="flex items-start gap-2.5">
              <Building2 size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Empresa</p>
                <p className="text-xs text-[#1e293b]">{lead.company}</p>
              </div>
            </div>
          )}

          {lead.telefono && (
            <div className="flex items-start gap-2.5">
              <Phone size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Teléfono</p>
                <p className="text-xs text-[#1e293b]">{lead.telefono}</p>
              </div>
            </div>
          )}

          {lead.sector && (
            <div className="flex items-start gap-2.5">
              <Globe size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Sector</p>
                <p className="text-xs text-[#1e293b]">{lead.sector}</p>
              </div>
            </div>
          )}

          {lead.area && (
            <div className="flex items-start gap-2.5">
              <Tag size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Área / Solución</p>
                <p className="text-xs text-[#1e293b]">{lead.area}{lead.solucion ? ` · ${lead.solucion}` : ''}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2.5">
            <Calendar size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Fecha · Canal</p>
              <p className="text-xs text-[#1e293b]">{lead.date}</p>
              <span className={`inline-flex items-center mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium border ${sourceStyle[lead.source]}`}>
                {lead.source}
              </span>
            </div>
          </div>

          {lead.vendedor && (
            <div className="flex items-start gap-2.5">
              <Briefcase size={13} className="text-[#94a3b8] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Vendedor</p>
                <p className="text-xs text-[#1d6ae5] font-medium">{lead.vendedor}</p>
                {lead.status2 && <p className="text-xs text-[#64748b]">{lead.status2}</p>}
              </div>
            </div>
          )}

          {lead.solicitud && (
            <div className="mt-1 p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
              <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider mb-1">Solicitud</p>
              <p className="text-xs text-[#1e293b] leading-relaxed">{lead.solicitud}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#e2e8f0] flex-shrink-0">
        <div className="flex gap-2">
          <button className="flex-1 py-2 text-xs font-semibold rounded-lg bg-[#1d6ae5] hover:bg-[#1558c0] text-white transition-colors">
            Editar
          </button>
          <button className="flex-1 py-2 text-xs font-medium rounded-lg border border-[#e2e8f0] text-[#64748b] hover:bg-[#f8fafc] transition-colors">
            Exportar
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LeadsPage() {
  const [allLeads, setAllLeads] = useState<Lead[]>(initialLeads)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All')
  const [sourceFilter, setSourceFilter] = useState<LeadSource | 'All'>('All')
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  const filtered = useMemo(() => {
    let rows = [...allLeads]
    if (search) {
      const q = search.toLowerCase()
      rows = rows.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.area.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== 'All') rows = rows.filter(l => l.status === statusFilter)
    if (sourceFilter !== 'All') rows = rows.filter(l => l.source === sourceFilter)
    rows.sort((a, b) => {
      const cmp = String(a[sortKey]).localeCompare(String(b[sortKey]))
      return sortDir === 'asc' ? cmp : -cmp
    })
    return rows
  }, [allLeads, search, statusFilter, sourceFilter, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const counts = useMemo(() => ({
    all:          allLeads.length,
    calificado:   allLeads.filter(l => l.status === 'Calificado').length,
    noCalificado: allLeads.filter(l => l.status === 'No Calificado').length,
    spam:         allLeads.filter(l => l.status === 'SPAM').length,
  }), [allLeads])

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
    setPage(1)
  }

  function toggleAll() {
    if (selected.size === paginated.length) setSelected(new Set())
    else setSelected(new Set(paginated.map(l => l.id)))
  }

  function toggleOne(id: string) {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function handleAddLead(lead: Lead) {
    setAllLeads(prev => [lead, ...prev])
    setShowAddForm(false)
    setPage(1)
    setSearch('')
    setStatusFilter('All')
    setSourceFilter('All')
  }

  function handleRowClick(lead: Lead) {
    setSelectedLead(prev => prev?.id === lead.id ? null : lead)
  }

  const allChecked = paginated.length > 0 && paginated.every(l => selected.has(l.id))
  const nextId = `N${String(allLeads.length + 1).padStart(3, '0')}`

  const cols: { key: SortKey; label: string }[] = [
    { key: 'name',    label: 'Lead'    },
    { key: 'company', label: 'Empresa' },
    { key: 'source',  label: 'Canal'   },
    { key: 'area',    label: 'Área'    },
    { key: 'status',  label: 'Status'  },
    { key: 'date',    label: 'Fecha'   },
  ]

  return (
    <>
      {showAddForm && (
        <AddLeadModal
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddLead}
          nextId={nextId}
        />
      )}

      <div className="flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between px-8 py-4 border-b border-[#e2e8f0] bg-white/90 backdrop-blur-md z-10">
          <div>
            <h1 className="text-lg font-bold text-[#1e293b]">Leads</h1>
            <p className="text-xs text-[#94a3b8]">{allLeads.length} leads en total · Leads Marketing 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] hover:text-[#1e293b] hover:border-[#1d6ae5]/40 text-xs font-medium transition-all">
              <Download size={13} />
              Exportar
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1d6ae5] hover:bg-[#1558c0] transition-colors text-xs font-semibold text-white"
            >
              <UserPlus size={13} />
              Agregar Lead
            </button>
          </div>
        </header>

        {/* Body: main content + optional side panel */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Scrollable main area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-5">

            {/* Summary pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Todos',          value: counts.all,          icon: Users,        color: 'text-[#1d6ae5]',   bg: 'bg-[#1d6ae5]/10', filter: 'All'           as LeadStatus | 'All' },
                { label: 'Calificados',    value: counts.calificado,   icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50',   filter: 'Calificado'    as LeadStatus | 'All' },
                { label: 'No Calificados', value: counts.noCalificado, icon: XCircle,      color: 'text-amber-600',   bg: 'bg-amber-50',     filter: 'No Calificado' as LeadStatus | 'All' },
                { label: 'SPAM',           value: counts.spam,         icon: AlertTriangle,color: 'text-rose-500',    bg: 'bg-rose-50',      filter: 'SPAM'          as LeadStatus | 'All' },
              ].map(({ label, value, icon: Icon, color, bg, filter }) => (
                <button
                  key={label}
                  onClick={() => { setStatusFilter(filter); setPage(1) }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${
                    statusFilter === filter
                      ? 'bg-[#1d6ae5]/10 border-[#1d6ae5]/30'
                      : 'bg-white border-[#e2e8f0] hover:border-[#1d6ae5]/30 shadow-sm'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={15} className={color} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-[#1e293b] leading-tight">{value}</p>
                    <p className="text-xs text-[#64748b]">{label}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Search + filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder="Buscar por nombre, email o empresa…"
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1) }}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors shadow-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-[#94a3b8] flex-shrink-0" />
                {/* Status dropdown */}
                <select
                  value={statusFilter}
                  onChange={e => { setStatusFilter(e.target.value as LeadStatus | 'All'); setPage(1) }}
                  className="px-3 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="All">Todos los status</option>
                  <option value="Calificado">Calificado</option>
                  <option value="No Calificado">No Calificado</option>
                  <option value="SPAM">SPAM</option>
                </select>
                {/* Source dropdown */}
                <select
                  value={sourceFilter}
                  onChange={e => { setSourceFilter(e.target.value as LeadSource | 'All'); setPage(1) }}
                  className="px-3 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] focus:outline-none focus:border-[#1d6ae5]/60 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="All">Todos los canales</option>
                  {(['Formularios', 'WhatsApp', 'Correo Directo'] as LeadSource[]).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden shadow-sm">

              {selected.size > 0 && (
                <div className="flex items-center gap-4 px-5 py-3 bg-[#1d6ae5]/10 border-b border-[#1d6ae5]/20">
                  <span className="text-xs font-semibold text-[#1d6ae5]">{selected.size} seleccionados</span>
                  <button className="text-xs text-[#64748b] hover:text-rose-500 transition-colors">Eliminar</button>
                  <button className="text-xs text-[#64748b] hover:text-amber-600 transition-colors">Cambiar Status</button>
                  <button className="text-xs text-[#64748b] hover:text-[#1d6ae5] transition-colors">Exportar</button>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#e2e8f0]">
                      <th className="pl-5 pr-3 py-3 w-10">
                        <input type="checkbox" checked={allChecked} onChange={toggleAll} className="w-3.5 h-3.5 rounded accent-[#1d6ae5] cursor-pointer" />
                      </th>
                      {cols.map(({ key, label }) => (
                        <th key={key} onClick={() => handleSort(key)}
                          className="py-3 pr-5 text-left text-xs font-semibold text-[#94a3b8] uppercase tracking-wider cursor-pointer select-none whitespace-nowrap hover:text-[#64748b] transition-colors">
                          <span className="flex items-center gap-1">
                            {label}
                            <SortIcon col={key} sortKey={sortKey} sortDir={sortDir} />
                          </span>
                        </th>
                      ))}
                      <th className="py-3 pr-5 text-left text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#f1f5f9]">
                    {paginated.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-16 text-center text-sm text-[#94a3b8]">
                          No se encontraron leads con esos filtros.
                        </td>
                      </tr>
                    ) : paginated.map(lead => {
                      const st = statusConfig[lead.status]
                      const isSelected = selected.has(lead.id)
                      const isActive = selectedLead?.id === lead.id
                      return (
                        <tr
                          key={lead.id}
                          onClick={() => handleRowClick(lead)}
                          className={`group transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#1d6ae5]/10'
                              : isSelected
                              ? 'bg-[#1d6ae5]/5'
                              : 'hover:bg-[#f8fafc]'
                          }`}
                        >
                          {/* Checkbox — stop row-click propagation */}
                          <td className="pl-5 pr-3 py-3.5" onClick={e => e.stopPropagation()}>
                            <input type="checkbox" checked={isSelected} onChange={() => toggleOne(lead.id)} className="w-3.5 h-3.5 rounded accent-[#1d6ae5] cursor-pointer" />
                          </td>

                          {/* Name */}
                          <td className="py-3.5 pr-5">
                            <div className="flex items-center gap-3">
                              <Avatar name={lead.name} />
                              <div>
                                <p className="text-sm font-medium text-[#1e293b] whitespace-nowrap">{lead.name}</p>
                                <p className="text-xs text-[#94a3b8]">{lead.email}</p>
                              </div>
                            </div>
                          </td>

                          {/* Company */}
                          <td className="py-3.5 pr-5">
                            <p className="text-sm text-[#64748b] whitespace-nowrap">{lead.company || '—'}</p>
                            {lead.puesto && <p className="text-xs text-[#94a3b8]">{lead.puesto}</p>}
                          </td>

                          {/* Canal */}
                          <td className="py-3.5 pr-5">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border whitespace-nowrap ${sourceStyle[lead.source]}`}>
                              {lead.source}
                            </span>
                          </td>

                          {/* Área */}
                          <td className="py-3.5 pr-5">
                            <p className="text-sm text-[#64748b] whitespace-nowrap">{lead.area || '—'}</p>
                            {lead.solucion && <p className="text-xs text-[#94a3b8]">{lead.solucion}</p>}
                          </td>

                          {/* Status */}
                          <td className="py-3.5 pr-5">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${st.text} ${st.bg}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                              {lead.status}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="py-3.5 pr-5">
                            <p className="text-xs text-[#94a3b8] whitespace-nowrap">{lead.date}</p>
                            {lead.vendedor && <p className="text-xs text-[#1d6ae5]">{lead.vendedor}</p>}
                          </td>

                          {/* Actions — stop row-click propagation */}
                          <td className="py-3.5 pr-5" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#1d6ae5]/10 text-[#1d6ae5] hover:bg-[#1d6ae5]/20 transition-colors whitespace-nowrap"
                              >
                                Ver
                              </button>
                              <button className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#f1f5f9] text-[#64748b] hover:text-[#1e293b] transition-colors">
                                Editar
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#e2e8f0]">
                <p className="text-xs text-[#94a3b8]">
                  Mostrando{' '}
                  <span className="text-[#64748b] font-medium">
                    {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}
                  </span>{' '}
                  de <span className="text-[#64748b] font-medium">{filtered.length}</span> leads
                </p>
                <div className="flex items-center gap-1">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    className="flex items-center justify-center w-7 h-7 rounded-md bg-[#f1f5f9] text-[#64748b] hover:text-[#1e293b] disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    <ChevronLeft size={13} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => setPage(p)}
                      className={`flex items-center justify-center w-7 h-7 rounded-md text-xs font-medium transition-colors ${p === page ? 'bg-[#1d6ae5] text-white' : 'bg-[#f1f5f9] text-[#64748b] hover:text-[#1e293b]'}`}>
                      {p}
                    </button>
                  ))}
                  <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                    className="flex items-center justify-center w-7 h-7 rounded-md bg-[#f1f5f9] text-[#64748b] hover:text-[#1e293b] disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Detail side panel */}
          {selectedLead && (
            <DetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
          )}
        </div>
      </div>
    </>
  )
}
