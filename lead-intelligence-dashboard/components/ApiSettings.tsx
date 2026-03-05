'use client'

import { useState } from 'react'
import { Bot, Flame, Eye, EyeOff, CheckCircle2, Key } from 'lucide-react'

interface ApiEntry {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  envKey: string
  maskedValue: string
  docsUrl: string
  color: string
  bgColor: string
}

const APIs: ApiEntry[] = [
  {
    id: 'claude',
    name: 'Claude (Anthropic)',
    description: 'AI-powered lead scoring, email drafting, and intelligent insights.',
    icon: <Bot size={20} />,
    envKey: 'ANTHROPIC_API_KEY',
    maskedValue: 'sk-ant-api03-••••••••••••••••••••••••••••••••••YDoUUwAA',
    docsUrl: 'https://docs.anthropic.com',
    color: 'text-[#6c47ff]',
    bgColor: 'bg-[#6c47ff]/10',
  },
  {
    id: 'firecrawl',
    name: 'Firecrawl',
    description: 'Web scraping and data extraction for enriching lead profiles.',
    icon: <Flame size={20} />,
    envKey: 'FIRECRAWL_API_KEY',
    maskedValue: 'fc-••••••••••••••••••••••••••••••4b580',
    docsUrl: 'https://docs.firecrawl.dev',
    color: 'text-[#f97316]',
    bgColor: 'bg-[#f97316]/10',
  },
]

export default function ApiSettings() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const toggle = (id: string) =>
    setRevealed(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Key size={20} className="text-[#1d6ae5]" />
          <h1 className="text-xl font-bold text-[#1e293b]">API Configuration</h1>
        </div>
        <p className="text-sm text-[#64748b]">
          Manage your third-party API integrations. Keys are stored securely in your environment variables.
        </p>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {APIs.map(api => (
          <div
            key={api.id}
            className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              {/* Left: icon + info */}
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${api.bgColor} ${api.color}`}>
                  {api.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-[#1e293b]">{api.name}</h2>
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <CheckCircle2 size={10} />
                      Connected
                    </span>
                  </div>
                  <p className="text-xs text-[#64748b] mt-0.5">{api.description}</p>
                  <a
                    href={api.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#1d6ae5] hover:underline mt-1 inline-block"
                  >
                    View docs →
                  </a>
                </div>
              </div>

              {/* Right: status dot */}
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
            </div>

            {/* Key display */}
            <div className="mt-4 pt-4 border-t border-[#f1f5f9]">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#94a3b8] mb-1.5">
                {api.envKey}
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-2 text-[#1e293b] font-mono truncate">
                  {revealed[api.id] ? api.maskedValue.replace(/•+/, '') : api.maskedValue}
                </code>
                <button
                  onClick={() => toggle(api.id)}
                  className="flex items-center justify-center w-8 h-8 rounded-lg border border-[#e2e8f0] bg-white hover:bg-[#f8fafc] transition-colors text-[#94a3b8] hover:text-[#1e293b]"
                  title={revealed[api.id] ? 'Hide key' : 'Show key'}
                >
                  {revealed[api.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <p className="text-[10px] text-[#94a3b8] mt-1.5">
                Stored in <code className="text-[#64748b]">.env.local</code> — never committed to version control.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-6 p-4 bg-[#1d6ae5]/5 border border-[#1d6ae5]/15 rounded-xl">
        <p className="text-xs text-[#1d6ae5] font-semibold mb-1">Security Note</p>
        <p className="text-xs text-[#64748b] leading-relaxed">
          API keys are loaded server-side via Next.js environment variables and are never exposed to the browser.
          To rotate a key, update <code className="text-[#1e293b]">.env.local</code> and restart the dev server.
        </p>
      </div>
    </div>
  )
}
