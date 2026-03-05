import Sidebar from '@/components/Sidebar'
import AiLeadsPage from '@/components/AiLeadsPage'

export default function AILeads() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f0f4f8]">
      <Sidebar />
      <main className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <AiLeadsPage />
      </main>
    </div>
  )
}
