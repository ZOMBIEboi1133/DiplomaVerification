import React, { useState } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { formatAddress } from '../utils/helpers'

export function VerifierPanel() {
  const { contract, isConnected } = useWeb3()
  const [searchId, setSearchId] = useState('')
  const [result, setResult] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contract || !searchId) {
      setError('Please enter a certificate ID')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const certId = parseInt(searchId)
      const metadata = await contract.getCertificateMetadata(certId)
      const isValid = await contract.verifyCertificate(certId)

      setResult({
        id: certId,
        metadata,
        isValid,
        verifiedAt: new Date().toLocaleString(),
      })
    } catch (error: any) {
      setError(error.message.includes('Access denied') 
        ? 'You do not have access to verify this certificate' 
        : `Certificate not found: ${error.message}`)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800 font-medium">Please connect your wallet to verify certificates</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Certificate Verification</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Certificate ID</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter certificate ID"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                disabled={loading}
                className={`px-6 py-2 font-bold rounded-lg text-white transition ${
                  loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {loading ? 'Verifying...' : 'Verify'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">{error}</p>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
              result.isValid ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {result.isValid ? '✓' : '✗'}
            </div>
            <div>
              <p className="text-gray-600">Verification Status</p>
              <p className={`text-2xl font-bold ${result.isValid ? 'text-green-600' : 'text-red-600'}`}>
                {result.isValid ? 'VERIFIED' : 'INVALID'}
              </p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-lg font-bold mb-4">Certificate Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Certificate ID</p>
                <p className="font-bold">{result.id}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Issuer</p>
                <p className="font-mono text-sm">{formatAddress(result.metadata.issuer)}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Student</p>
                <p className="font-mono text-sm">{formatAddress(result.metadata.student)}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Issued Date</p>
                <p className="font-bold">{new Date(result.metadata.issuedAt * 1000).toLocaleDateString()}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Status</p>
                <p className={`font-bold ${result.metadata.revoked ? 'text-red-600' : 'text-green-600'}`}>
                  {result.metadata.revoked ? 'REVOKED' : 'ACTIVE'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">Verified At</p>
                <p className="font-bold text-sm">{result.verifiedAt}</p>
              </div>
            </div>
          </div>

          {result.metadata.ipfsHash && (
            <div className="border-t pt-6">
              <h2 className="text-lg font-bold mb-4">Document</h2>
              <div className="p-4 bg-gray-50 rounded">
                <p className="text-gray-600 text-sm">IPFS Hash</p>
                <p className="font-mono text-xs break-all">{result.metadata.ipfsHash}</p>
                <a
                  href={`https://ipfs.io/ipfs/${result.metadata.ipfsHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-blue-600 hover:underline text-sm"
                >
                  View on IPFS Gateway →
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
