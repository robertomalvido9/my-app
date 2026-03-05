'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Zap,
  ChevronRight,
  LogOut,
  KeyRound,
  Bot,
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Users,           label: 'Leads',     href: '/leads' },
  { icon: Bot,             label: 'AI Leads',  href: '/ai-leads' },
  { icon: TrendingUp,      label: 'Pipeline',  href: '/pipeline' },
  { icon: BarChart3,       label: 'Analytics', href: '/analytics' },
  { icon: Bell,            label: 'Alerts',    href: '/alerts', badge: 3 },
  { icon: KeyRound,        label: 'API Keys',  href: '/api-settings' },
  { icon: Settings,        label: 'Settings',  href: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col bg-white border-r border-[#e2e8f0] h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#e2e8f0]">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#1d6ae5]">
          <Zap size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#1e293b] leading-tight">LeadIntel</p>
          <p className="text-[10px] text-[#94a3b8] uppercase tracking-widest">Pro Dashboard</p>
        </div>
      </div>

      {/* Nav section label */}
      <div className="px-6 pt-6 pb-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#94a3b8]">Main Menu</p>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map(({ icon: Icon, label, href, badge }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                ${isActive
                  ? 'bg-[#1d6ae5]/10 text-[#1d6ae5]'
                  : 'text-[#64748b] hover:bg-[#f8fafc] hover:text-[#1e293b]'}
              `}
            >
              <Icon
                size={17}
                className={`flex-shrink-0 transition-colors ${isActive ? 'text-[#1d6ae5]' : 'text-[#94a3b8] group-hover:text-[#1d6ae5]'}`}
              />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#1d6ae5] text-[10px] font-bold text-white">
                  {badge}
                </span>
              )}
              {isActive && <ChevronRight size={13} className="text-[#1d6ae5]" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-[#e2e8f0] space-y-3">
        {/* User */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#f8fafc]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1d6ae5] to-[#0c2461] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            SJ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#1e293b] truncate">Sarah Johnson</p>
            <p className="text-[10px] text-[#94a3b8] truncate">Sales Manager</p>
          </div>
          <button className="text-[#94a3b8] hover:text-[#1d6ae5] transition-colors">
            <LogOut size={14} />
          </button>
        </div>

        {/* Upgrade banner */}
        <div className="px-3 py-3 rounded-lg bg-[#1d6ae5]/5 border border-[#1d6ae5]/15">
          <p className="text-xs font-semibold text-[#1d6ae5] mb-0.5">Upgrade to Enterprise</p>
          <p className="text-[10px] text-[#64748b] leading-snug">Unlock AI scoring & advanced integrations</p>
          <button className="mt-2 text-[10px] font-semibold text-white bg-[#1d6ae5] hover:bg-[#1558c0] transition-colors px-2.5 py-1 rounded-md">
            Learn more →
          </button>
        </div>
      </div>
    </aside>
  )
}
