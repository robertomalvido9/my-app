import Sidebar from '@/components/Sidebar'
import LeadsPage from '@/components/LeadsPage'

export default function Leads() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f0f4f8]">
      <Sidebar />
      <main className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <LeadsPage />
      </main>
    </div>
  )
}
