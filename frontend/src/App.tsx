import React, { useState } from 'react'
import { Web3Provider } from './context/Web3Context'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { IssuerPanel } from './pages/IssuerPanel'
import { StudentPanel } from './pages/StudentPanel'
import { VerifierPanel } from './pages/VerifierPanel'
import { CourseCompletion } from './pages/CourseCompletion'
import './index.css'

function AppContent() {
  const [currentPage, setCurrentPage] = useState<string>('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'issuer':
        return <IssuerPanel />
      case 'student':
        return <StudentPanel />
      case 'verifier':
        return <VerifierPanel />
      case 'course':
        return <CourseCompletion />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto px-6 py-8">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Web3Provider>
      <AppContent />
    </Web3Provider>
  )
}
