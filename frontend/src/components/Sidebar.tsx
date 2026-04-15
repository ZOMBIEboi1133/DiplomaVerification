import React from 'react'

export function Sidebar({ currentPage, onPageChange }) {
  const pages = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'issuer', label: '🏫 Issuer Panel' },
    { id: 'student', label: '👨‍🎓 Student Panel' },
    { id: 'verifier', label: '✓ Verifier Panel' },
    { id: 'course', label: '📚 Course Completion' },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-8">Menu</h2>
        <nav className="space-y-2">
          {pages.map((page) => (
            <button
              key={page.id}
              onClick={() => onPageChange(page.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                currentPage === page.id
                  ? 'bg-blue-600 font-bold'
                  : 'hover:bg-gray-800'
              }`}
            >
              {page.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}
