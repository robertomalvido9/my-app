import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { FirecrawlClient } from '@mendable/firecrawl-js'
import { AILead } from '@/lib/ai-leads-data'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SEARCH_QUERIES = [
  'empresas fintech México transformación digital identidad usuarios 2025',
  'bancos México banca digital ciberseguridad IAM autenticación',
  'retail México ecommerce digital clientes millones 2025',
]

export async function GET() {
  const firecrawl = new FirecrawlClient({ apiKey: process.env.FIRECRAWL_API_KEY! })
  try {
    // 1) Scrape search results from multiple queries
    const allSnippets: string[] = []

    for (const query of SEARCH_QUERIES) {
      try {
        const result = await firecrawl.search(query, { limit: 4 })
        const webResults = result.web ?? []
        for (const item of webResults) {
          const i = item as Record<string, unknown>
          const snippet = `Company source: ${String(i.url ?? '')}\nTitle: ${String(i.title ?? '')}\nContent: ${String(i.markdown ?? i.description ?? '').slice(0, 600)}`
          allSnippets.push(snippet)
        }
      } catch {
        // continue with other queries if one fails
      }
    }

    if (allSnippets.length === 0) {
      return NextResponse.json({ error: 'No data returned from Firecrawl' }, { status: 502 })
    }

    // 2) Ask Claude to extract and score companies from the scraped content
    const systemPrompt = `You are a B2B sales intelligence analyst for TEC360Cloud, a cybersecurity and Identity & Access Management (IAM/CIAM) company based in Mexico serving Latin America.

TEC360Cloud's services: Okta, Auth0, CrowdStrike, Zscaler, Yubico, Jumio, Incode, LeanIX, SAP Incentive Management, Cornerstone.
Ideal customers: medium-to-large enterprises in Mexico/LATAM in Finance, Fintech, Retail, Technology, Healthcare, Manufacturing, Airlines, Telecom. Companies with many users, digital transformation initiatives, or regulatory compliance requirements (CNBV, NOM-024, LFPIORPI, PCI-DSS, SOX).

Score each company 0-100 based on:
- industryFit (0-25): Finance/Fintech=25, Tech=24, Retail=20, Healthcare/Telecom=20, Manufacturing=18, Other=10
- companySize (0-25): Enterprise(10k+)=25, Large(1k-10k)=20, Mid(200-1k)=14, Small=8
- digitalMaturity (0-25): High digital transformation=25, Medium=17, Low=10
- securityNeeds (0-25): Regulated/financial=22+, Many users/CIAM needs=18+, Basic=10`

    const userPrompt = `From these web search results, extract up to 8 real Mexican or Latin American companies that would be strong leads for TEC360Cloud's IAM/CIAM/cybersecurity services.

Search results:
${allSnippets.join('\n\n---\n\n')}

Return ONLY a valid JSON array (no markdown, no explanation). Each object must have exactly these fields:
{
  "company": "Full company name",
  "website": "https://...",
  "industry": "Industry in Spanish",
  "size": "Enterprise|Large|Mid-Market",
  "country": "México or country name",
  "city": "City name",
  "employees": "Approximate employees e.g. '5,000+'",
  "description": "1-2 sentence description in Spanish",
  "score": 0-100 number,
  "scoreBreakdown": { "industryFit": 0-25, "companySize": 0-25, "digitalMaturity": 0-25, "securityNeeds": 0-25 },
  "whyGoodFit": "2-3 sentences in Spanish explaining why they need IAM/CIAM/cybersecurity",
  "suggestedSolution": "Specific TEC360 products that fit (e.g. Auth0, Okta, CrowdStrike)",
  "contactApproach": "1-2 sentence outreach strategy in Spanish",
  "priority": "Hot|Warm|Cold"
}`

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    })

    const raw = (message.content[0] as { type: string; text: string }).text.trim()
    // Strip any accidental markdown code fences
    const jsonText = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
    const parsed: Omit<AILead, 'id' | 'scrapedAt'>[] = JSON.parse(jsonText)

    const scrapedAt = new Date().toISOString().slice(0, 10)
    const leads: AILead[] = parsed.map((l, i) => ({
      ...l,
      id: `SC${String(Date.now()).slice(-6)}${i}`,
      scrapedAt,
    }))

    return NextResponse.json({ leads, scrapedAt })
  } catch (err) {
    console.error('AI Leads API error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal error' },
      { status: 500 }
    )
  }
}
