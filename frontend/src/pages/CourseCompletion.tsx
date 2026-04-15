import React, { useState } from 'react'
import { useWeb3 } from '../context/Web3Context'

export function CourseCompletion() {
  const { contract, isConnected } = useWeb3()
  const [formData, setFormData] = useState({
    studentAddress: '',
    courseId: '',
    courseName: '',
    score: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contract || !isConnected) {
      setError('Please connect wallet first')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const score = Math.min(Math.max(parseInt(formData.score), 0), 100)
      
      const tx = await contract.recordCourseCompletion(
        formData.studentAddress,
        parseInt(formData.courseId),
        formData.courseName,
        score
      )

      const receipt = await tx.wait()
      setSuccess(`Course completion recorded! Transaction: ${receipt.hash}`)
      setFormData({ studentAddress: '', courseId: '', courseName: '', score: '' })
    } catch (error: any) {
      setError(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800 font-medium">Please connect your wallet to record course completion</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Record Course Completion</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">New Course Record</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Student Wallet Address</label>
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
              <label className="block text-sm font-medium mb-2">Course Name</label>
              <input
                type="text"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                placeholder="e.g., Blockchain Fundamentals"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Final Score</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  name="score"
                  value={formData.score}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="flex-1"
                />
                <input
                  type="number"
                  name="score"
                  value={formData.score}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-16 px-2 py-2 border rounded text-center"
                  required
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-gray-600">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 px-4 rounded-lg font-bold text-white transition ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Recording...' : 'Record Completion'}
            </button>
          </form>

          {success && (
            <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm">
              ✓ {success}
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-800 rounded-lg text-sm">
              ✗ {error}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Information</h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-bold mb-2">What This Does</h3>
              <p className="text-gray-700">Records course completion on the blockchain for a student.</p>
            </div>

            <div>
              <h3 className="font-bold mb-2">Score Scale</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>0-39: Fail (F)</li>
                <li>40-54: Poor (D)</li>
                <li>55-69: Fair (C)</li>
                <li>70-84: Good (B)</li>
                <li>85-100: Excellent (A)</li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded p-3">
              <p className="text-blue-800 text-xs">
                💡 Once recorded, the student can receive a certificate for this course completion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
