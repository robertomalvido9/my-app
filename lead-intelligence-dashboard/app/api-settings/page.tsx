import Sidebar from '@/components/Sidebar'
import ApiSettings from '@/components/ApiSettings'

export default function ApiSettingsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f0f4f8]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <ApiSettings />
      </main>
    </div>
  )
}
