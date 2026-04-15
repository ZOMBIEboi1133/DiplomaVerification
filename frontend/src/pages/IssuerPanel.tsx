import React, { useState } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { formatAddress } from '../utils/helpers'

export function IssuerPanel() {
  const { account, contract, isConnected } = useWeb3()
  const [formData, setFormData] = useState({
    studentAddress: '',
    courseName: '',
    courseId: '',
    score: '',
    ipfsHash: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected || !contract) {
      alert('Please connect wallet first')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const certificateHash = ethers.id(formData.studentAddress + formData.courseId)
      
      const tx = await contract.issueCertificate(
        formData.studentAddress,
        certificateHash,
        formData.ipfsHash || 'QmExampleIPFSHash1234567890',
        parseInt(formData.courseId)
      )

      const receipt = await tx.wait()
      setMessage(`Certificate issued successfully! Transaction: ${receipt.hash}`)
      setFormData({ studentAddress: '', courseName: '', courseId: '', score: '', ipfsHash: '' })
    } catch (error: any) {
      setMessage(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800 font-medium">Please connect your wallet to access Issuer Panel</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 font-medium">Connected as: {formatAddress(account || '')}</p>
      </div>

      <h1 className="text-3xl font-bold">Issuer Panel</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Issue New Certificate</h2>
          
          <form onSubmit={handleIssueCertificate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Student Address</label>
              <input
                type="text"
                name="studentAddress"
                value={formData.studentAddress}
                onChange={handleChange}
                placeholder="0x..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Course Name</label>
              <input
                type="text"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                placeholder="e.g., Blockchain Development"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Course ID</label>
              <input
                type="number"
                name="courseId"
                value={formData.courseId}
                onChange={handleChange}
                placeholder="e.g., 1001"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Score/Grade</label>
              <input
                type="number"
                name="score"
                value={formData.score}
                onChange={handleChange}
                placeholder="0-100"
                min="0"
                max="100"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">IPFS Hash (Optional)</label>
              <input
                type="text"
                name="ipfsHash"
                value={formData.ipfsHash}
                onChange={handleChange}
                placeholder="QmXx..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 px-4 rounded-lg font-bold text-white transition ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Issuing...' : 'Issue Certificate'}
            </button>
          </form>

          {message && (
            <div className={`mt-4 p-3 rounded-lg text-sm ${
              message.includes('Error') ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'
            }`}>
              {message}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Recent Actions</h2>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 bg-gray-50 rounded flex items-center justify-between">
                <div>
                  <p className="font-medium">Certificate #{5000 + i}</p>
                  <p className="text-sm text-gray-600">To: 0x7c...9e</p>
                </div>
                <span className="text-green-600">✓</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

import { ethers } from 'ethers'
