'use client'

import { useState, useMemo } from 'react'
import {
  Bot,
  Flame,
  Snowflake,
  Search,
  SlidersHorizontal,
  RefreshCw,
  Building2,
  Globe,
  Users,
  Lightbulb,
  ChevronRight,
  X,
  TrendingUp,
  Shield,
  Zap,
  Target,
  ExternalLink,
  CheckCircle2,
  Loader2,
  BarChart3,
} from 'lucide-react'
import {
  aiLeads as staticLeads,
  AILead,
  Priority,
  getScoreColor,
  getScoreLabel,
  getPriorityConfig,
  industryOptions,
  priorityOptions,
} from '@/lib/ai-leads-data'

// ── Score Ring ─────────────────────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const r = 22
  const circ = 2 * Math.PI * r
  const fill = (score / 100) * circ
  const c = getScoreColor(score)
  return (
    <div className="relative flex items-center justify-center w-14 h-14 flex-shrink-0">
      <svg width="56" height="56" className="-rotate-90">
        <circle cx="28" cy="28" r={r} stroke="#e2e8f0" strokeWidth="4" fill="none" />
        <circle
          cx="28" cy="28" r={r}
          stroke={score >= 85 ? '#10b981' : score >= 70 ? '#1d6ae5' : score >= 55 ? '#f59e0b' : '#94a3b8'}
          strokeWidth="4" fill="none"
          strokeDasharray={`${fill} ${circ}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-sm font-bold leading-none ${c.text}`}>{score}</span>
      </div>
    </div>
  )
}

// ── Score Bar ──────────────────────────────────────────────────────────────────
function ScoreBar({ label, value, max = 25, color }: { label: string; value: number; max?: number; color: string }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-[10px] text-[#64748b] font-medium">{label}</span>
        <span className="text-[10px] font-bold text-[#1e293b]">{value}/{max}</span>
      </div>
      <div className="h-1.5 bg-[#f1f5f9] rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

// ── Priority Badge ─────────────────────────────────────────────────────────────
function PriorityBadge({ priority }: { priority: Priority }) {
  const cfg = getPriorityConfig(priority)
  const icons = { Hot: Flame, Warm: TrendingUp, Cold: Snowflake }
  const Icon = icons[priority]
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${cfg.text} ${cfg.bg} ${cfg.border}`}>
      <Icon size={9} />
      {priority}
    </span>
  )
}

// ── Detail Panel ───────────────────────────────────────────────────────────────
function DetailPanel({ lead, onClose }: { lead: AILead; onClose: () => void }) {
  const sc = getScoreColor(lead.score)
  const barColors = [
    'bg-emerald-500', 'bg-[#1d6ae5]', 'bg-violet-500', 'bg-amber-500',
  ]
  const breakdownItems = [
    { label: 'Ajuste de industria',     value: lead.scoreBreakdown.industryFit,     color: barColors[0] },
    { label: 'Tamaño de empresa',       value: lead.scoreBreakdown.companySize,      color: barColors[1] },
    { label: 'Madurez digital',         value: lead.scoreBreakdown.digitalMaturity,  color: barColors[2] },
    { label: 'Necesidades de seguridad',value: lead.scoreBreakdown.securityNeeds,    color: barColors[3] },
  ]
  return (
    <div className="w-[360px] flex-shrink-0 border-l border-[#e2e8f0] bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#e2e8f0] flex-shrink-0">
        <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Análisis de Lead</p>
        <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8] hover:text-[#64748b] transition-colors">
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Identity */}
        <div className="px-5 py-5 border-b border-[#f1f5f9]">
          <div className="flex items-start gap-3 mb-3">
            <ScoreRing score={lead.score} />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-[#1e293b] leading-snug">{lead.company}</h3>
              <p className="text-xs text-[#64748b] mt-0.5">{lead.industry} · {lead.city}, {lead.country}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <PriorityBadge priority={lead.priority} />
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${sc.text} ${sc.bg} ${sc.border}`}>
                  {getScoreLabel(lead.score)}
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-[#64748b] leading-relaxed">{lead.description}</p>
        </div>

        {/* Score breakdown */}
        <div className="px-5 py-4 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-1.5 mb-3">
            <BarChart3 size={12} className="text-[#1d6ae5]" />
            <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Desglose de Score</p>
          </div>
          <div className="space-y-2.5">
            {breakdownItems.map(item => (
              <ScoreBar key={item.label} label={item.label} value={item.value} color={item.color} />
            ))}
          </div>
        </div>

        {/* Why good fit */}
        <div className="px-5 py-4 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-1.5 mb-2">
            <Target size={12} className="text-emerald-500" />
            <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Por qué es buen fit</p>
          </div>
          <p className="text-xs text-[#1e293b] leading-relaxed">{lead.whyGoodFit}</p>
        </div>

        {/* Suggested solution */}
        <div className="px-5 py-4 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-1.5 mb-2">
            <Shield size={12} className="text-[#6c47ff]" />
            <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Solución Sugerida</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {lead.suggestedSolution.split(',').map(s => (
              <span key={s.trim()} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#6c47ff]/10 text-[#6c47ff] border border-[#6c47ff]/20">
                {s.trim()}
              </span>
            ))}
          </div>
        </div>

        {/* Contact approach */}
        <div className="px-5 py-4 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={12} className="text-amber-500" />
            <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Estrategia de Acercamiento</p>
          </div>
          <p className="text-xs text-[#1e293b] leading-relaxed">{lead.contactApproach}</p>
        </div>

        {/* Meta */}
        <div className="px-5 py-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <Users size={11} className="flex-shrink-0" />
            <span>{lead.employees} empleados</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <Globe size={11} className="flex-shrink-0" />
            <a href={lead.website} target="_blank" rel="noopener noreferrer" className="text-[#1d6ae5] hover:underline flex items-center gap-1">
              {lead.website.replace('https://', '')} <ExternalLink size={9} />
            </a>
          </div>
          {lead.linkedinUrl && (
            <div className="flex items-center gap-2 text-xs text-[#64748b]">
              <Building2 size={11} className="flex-shrink-0" />
              <a href={lead.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#1d6ae5] hover:underline flex items-center gap-1">
                LinkedIn <ExternalLink size={9} />
              </a>
            </div>
          )}
          <p className="text-[10px] text-[#94a3b8] mt-1">Analizado: {lead.scrapedAt}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#e2e8f0] flex-shrink-0">
        <div className="flex gap-2">
          <a
            href={`mailto:?subject=Lead TEC360: ${lead.company}&body=Empresa: ${lead.company}%0AScore: ${lead.score}/100%0APrioridad: ${lead.priority}%0AWebsite: ${lead.website}%0A%0APor qué es buen fit:%0A${lead.whyGoodFit}%0A%0ASolución sugerida: ${lead.suggestedSolution}`}
            className="flex-1 py-2 text-xs font-semibold rounded-lg bg-[#1d6ae5] hover:bg-[#1558c0] text-white transition-colors text-center"
          >
            Enviar por email
          </a>
          <a
            href={lead.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 text-xs font-medium rounded-lg border border-[#e2e8f0] text-[#64748b] hover:bg-[#f8fafc] transition-colors text-center"
          >
            Ver empresa
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Lead Card ──────────────────────────────────────────────────────────────────
function LeadCard({
  lead,
  isActive,
  onClick,
}: {
  lead: AILead
  isActive: boolean
  onClick: () => void
}) {
  const sc = getScoreColor(lead.score)
  return (
    <div
      onClick={onClick}
      className={`group bg-white rounded-xl border cursor-pointer transition-all hover:shadow-md ${
        isActive ? 'border-[#1d6ae5]/40 shadow-md bg-[#1d6ae5]/5' : 'border-[#e2e8f0] hover:border-[#1d6ae5]/30'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <ScoreRing score={lead.score} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#1e293b] truncate">{lead.company}</h3>
                <p className="text-xs text-[#64748b] truncate">{lead.industry}</p>
              </div>
              <PriorityBadge priority={lead.priority} />
            </div>
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${sc.text} ${sc.bg} ${sc.border}`}>
                {getScoreLabel(lead.score)}
              </span>
              <span className="text-[10px] text-[#94a3b8]">·</span>
              <span className="text-[10px] text-[#64748b]">{lead.city}, {lead.country}</span>
              <span className="text-[10px] text-[#94a3b8]">·</span>
              <span className="text-[10px] text-[#64748b]">{lead.employees} emp.</span>
            </div>
          </div>
          <ChevronRight size={14} className={`flex-shrink-0 mt-1 transition-colors ${isActive ? 'text-[#1d6ae5]' : 'text-[#e2e8f0] group-hover:text-[#94a3b8]'}`} />
        </div>
        <p className="text-xs text-[#64748b] mt-3 line-clamp-2 leading-relaxed">{lead.description}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {lead.suggestedSolution.split(',').slice(0, 3).map(s => (
            <span key={s.trim()} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#6c47ff]/10 text-[#6c47ff]">
              {s.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Summary Stat ──────────────────────────────────────────────────────────────
function StatPill({ icon: Icon, label, value, color, bg }: {
  icon: React.ElementType; label: string; value: number | string; color: string; bg: string
}) {
  return (
    <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl ${bg} border border-[#e2e8f0] bg-white shadow-sm`}>
      <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
        <Icon size={15} className={color} />
      </div>
      <div>
        <p className="text-xl font-bold text-[#1e293b] leading-tight">{value}</p>
        <p className="text-xs text-[#64748b]">{label}</p>
      </div>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function AiLeadsPage() {
  const [allLeads, setAllLeads]         = useState<AILead[]>(staticLeads)
  const [search, setSearch]             = useState('')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'All'>('All')
  const [industryFilter, setIndustryFilter] = useState<string>('All')
  const [minScore, setMinScore]         = useState(0)
  const [selected, setSelected]         = useState<AILead | null>(null)
  const [scanning, setScanning]         = useState(false)
  const [scanMsg, setScanMsg]           = useState('')
  const [lastScan, setLastScan]         = useState<string | null>(null)

  const filtered = useMemo(() => {
    let rows = [...allLeads]
    if (search) {
      const q = search.toLowerCase()
      rows = rows.filter(l =>
        l.company.toLowerCase().includes(q) ||
        l.industry.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.suggestedSolution.toLowerCase().includes(q)
      )
    }
    if (priorityFilter !== 'All') rows = rows.filter(l => l.priority === priorityFilter)
    if (industryFilter !== 'All') rows = rows.filter(l => l.industry === industryFilter)
    if (minScore > 0) rows = rows.filter(l => l.score >= minScore)
    return rows.sort((a, b) => b.score - a.score)
  }, [allLeads, search, priorityFilter, industryFilter, minScore])

  const counts = useMemo(() => ({
    total: allLeads.length,
    hot:   allLeads.filter(l => l.priority === 'Hot').length,
    warm:  allLeads.filter(l => l.priority === 'Warm').length,
    cold:  allLeads.filter(l => l.priority === 'Cold').length,
    avgScore: allLeads.length > 0
      ? Math.round(allLeads.reduce((s, l) => s + l.score, 0) / allLeads.length)
      : 0,
  }), [allLeads])

  async function handleScan() {
    setScanning(true)
    setScanMsg('Scrapeando la web con Firecrawl…')
    try {
      const res = await fetch('/api/ai-leads')
      setScanMsg('Analizando y calificando con Claude IA…')
      if (!res.ok) throw new Error(`Error ${res.status}`)
      const data: { leads: AILead[]; scrapedAt: string } = await res.json()
      if (data.leads?.length) {
        // Merge new leads (avoid duplicates by website)
        setAllLeads(prev => {
          const existingWebsites = new Set(prev.map(l => l.website))
          const newOnes = data.leads.filter(l => !existingWebsites.has(l.website))
          return [...prev, ...newOnes]
        })
        setLastScan(data.scrapedAt)
        setScanMsg(`✓ ${data.leads.length} leads encontrados y calificados`)
      } else {
        setScanMsg('No se encontraron leads nuevos')
      }
    } catch (err) {
      setScanMsg('Error al escanear. Revisa las API keys.')
      console.error(err)
    } finally {
      setScanning(false)
      setTimeout(() => setScanMsg(''), 5000)
    }
  }

  return (
    <>
      <div className="flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between px-8 py-4 border-b border-[#e2e8f0] bg-white/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#6c47ff]/10 flex items-center justify-center">
              <Bot size={18} className="text-[#6c47ff]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#1e293b]">AI Leads</h1>
              <p className="text-xs text-[#94a3b8]">
                Prospectos calificados por IA para TEC360Cloud · {allLeads.length} leads
                {lastScan && <span> · Último scan: {lastScan}</span>}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {scanMsg && (
              <span className="text-xs text-[#64748b] bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                {scanning && <Loader2 size={12} className="animate-spin" />}
                {!scanning && <CheckCircle2 size={12} className="text-emerald-500" />}
                {scanMsg}
              </span>
            )}
            <button
              onClick={handleScan}
              disabled={scanning}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6c47ff] hover:bg-[#5a3ad4] disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-xs font-semibold text-white"
            >
              {scanning ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
              {scanning ? 'Escaneando…' : 'Escanear con IA'}
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Main */}
          <div className="flex-1 overflow-y-auto p-8 space-y-5">

            {/* Summary stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <StatPill icon={Zap}       label="Score promedio"  value={counts.avgScore} color="text-[#1d6ae5]"   bg="bg-[#1d6ae5]/10" />
              <StatPill icon={Flame}     label="Hot leads"       value={counts.hot}      color="text-rose-600"   bg="bg-rose-50"      />
              <StatPill icon={TrendingUp}label="Warm leads"      value={counts.warm}     color="text-amber-600"  bg="bg-amber-50"     />
              <StatPill icon={Snowflake} label="Cold leads"      value={counts.cold}     color="text-sky-600"    bg="bg-sky-50"       />
            </div>

            {/* AI info banner */}
            <div className="flex items-start gap-3 p-4 bg-[#6c47ff]/5 border border-[#6c47ff]/15 rounded-xl">
              <Bot size={16} className="text-[#6c47ff] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#6c47ff] mb-0.5">Potenciado por Claude + Firecrawl</p>
                <p className="text-xs text-[#64748b] leading-relaxed">
                  Estos prospectos fueron investigados y calificados usando IA basándose en el perfil ideal de cliente de TEC360Cloud: empresas medianas-grandes en México y LATAM que necesiten IAM, CIAM o soluciones de ciberseguridad. Haz clic en "Escanear con IA" para descubrir nuevos prospectos en tiempo real.
                </p>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder="Buscar empresa, industria, solución…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#1e293b] placeholder-[#94a3b8] focus:outline-none focus:border-[#6c47ff]/50 transition-colors shadow-sm"
                />
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <SlidersHorizontal size={14} className="text-[#94a3b8]" />
                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value as Priority | 'All')}
                  className="px-3 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] focus:outline-none focus:border-[#6c47ff]/50 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="All">Todas las prioridades</option>
                  {priorityOptions.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <select
                  value={industryFilter}
                  onChange={e => setIndustryFilter(e.target.value)}
                  className="px-3 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] focus:outline-none focus:border-[#6c47ff]/50 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="All">Todas las industrias</option>
                  {industryOptions.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
                <select
                  value={minScore}
                  onChange={e => setMinScore(Number(e.target.value))}
                  className="px-3 py-2.5 text-sm rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] focus:outline-none focus:border-[#6c47ff]/50 transition-colors cursor-pointer shadow-sm"
                >
                  <option value={0}>Score: todos</option>
                  <option value={80}>Score ≥ 80</option>
                  <option value={70}>Score ≥ 70</option>
                  <option value={60}>Score ≥ 60</option>
                </select>
              </div>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#94a3b8]">
                Mostrando <span className="text-[#64748b] font-semibold">{filtered.length}</span> de {allLeads.length} leads
              </p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[10px] text-[#94a3b8]">Datos scrapeados en tiempo real</p>
              </div>
            </div>

            {/* Cards grid */}
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <Bot size={40} className="text-[#e2e8f0] mx-auto mb-3" />
                <p className="text-sm text-[#94a3b8]">No se encontraron leads con esos filtros.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filtered.map(lead => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    isActive={selected?.id === lead.id}
                    onClick={() => setSelected(prev => prev?.id === lead.id ? null : lead)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Detail side panel */}
          {selected && (
            <DetailPanel lead={selected} onClose={() => setSelected(null)} />
          )}
        </div>
      </div>
    </>
  )
}
