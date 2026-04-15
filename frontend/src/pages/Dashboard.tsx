import React from 'react'

export function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Certificates" value="1,234" icon="📜" />
        <StatCard title="Active Issuers" value="42" icon="🏫" />
        <StatCard title="Verified Today" value="89" icon="✓" />
        <StatCard title="Network Status" value="Active" icon="🟢" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentSection title="Recent Certificates" />
        <QuickActionsSection />
      </div>
    </div>
  )
}

function StatCard({ title, value, icon }: { title: string; value: string; icon: string }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  )
}

function RecentSection({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold mb-4">{title}</h2>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div>
              <p className="font-medium">Certificate #{5000 + i}</p>
              <p className="text-sm text-gray-600">Issued 2 hours ago</p>
            </div>
            <span className="text-green-600 font-bold">✓</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickActionsSection() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
      <div className="space-y-2">
        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition text-left font-medium">
          Issue Certificate
        </button>
        <button className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition text-left font-medium">
          Verify Certificate
        </button>
        <button className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition text-left font-medium">
          View My Certificates
        </button>
      </div>
    </div>
  )
}
