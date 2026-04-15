import React, { useState, useEffect } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { formatAddress } from '../utils/helpers'

export function StudentPanel() {
  const { account, contract, isConnected } = useWeb3()
  const [certificates, setCertificates] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedCert, setSelectedCert] = useState<any | null>(null)
  const [grantAccess, setGrantAccess] = useState({ viewer: '', expiresIn: '30' })

  useEffect(() => {
    if (isConnected && contract && account) {
      loadCertificates()
    }
  }, [isConnected, contract, account])

  const loadCertificates = async () => {
    setLoading(true)
    try {
      const certIds = await contract?.getStudentCertificates(account)
      const certs = []
      for (const id of certIds) {
        const metadata = await contract?.getCertificateMetadata(id)
        certs.push({ id: id.toString(), ...metadata })
      }
      setCertificates(certs)
    } catch (error) {
      console.error('Failed to load certificates:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGrantAccess = async () => {
    if (!contract || !selectedCert) return

    try {
      const expiresAt = Math.floor(Date.now() / 1000) + parseInt(grantAccess.expiresIn) * 24 * 3600
      const tx = await contract.grantViewerAccess(
        selectedCert.id,
        grantAccess.viewer,
        expiresAt
      )
      await tx.wait()
      alert('Access granted successfully!')
      setGrantAccess({ viewer: '', expiresIn: '30' })
      setSelectedCert(null)
    } catch (error: any) {
      alert(`Error: ${error.message}`)
    }
  }

  const handleRevokeAccess = async (certId: string, viewer: string) => {
    if (!contract) return

    try {
      const tx = await contract.revokeViewerAccess(certId, viewer)
      await tx.wait()
      alert('Access revoked successfully!')
      loadCertificates()
    } catch (error: any) {
      alert(`Error: ${error.message}`)
    }
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800 font-medium">Please connect your wallet to view certificate</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Certificates</h1>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading certificates...</p>
        </div>
      ) : certificates.length === 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-blue-800">No certificates found. Contact your issuer to create one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedCert?.id === cert.id
                    ? 'bg-blue-50 border-blue-600'
                    : 'bg-white border-gray-200 hover:border-blue-400'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold">Certificate #{cert.id}</p>
                    <p className="text-sm text-gray-600">
                      Issued: {new Date(cert.issuedAt * 1000).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={cert.revoked ? '🚫' : '✓'}>
                    {cert.revoked ? 'Revoked' : 'Valid'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {selectedCert && (
            <div className="bg-white rounded-lg shadow p-6 space-y-4">
              <h2 className="text-xl font-bold">Certificate Details</h2>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Certificate ID</p>
                  <p className="font-mono">{selectedCert.id}</p>
                </div>
                <div>
                  <p className="text-gray-600">Issuer</p>
                  <p className="font-mono">{formatAddress(selectedCert.issuer)}</p>
                </div>
                <div>
                  <p className="text-gray-600">IPFS Hash</p>
                  <p className="font-mono text-xs break-all">{selectedCert.ipfsHash}</p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <p className={selectedCert.revoked ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}>
                    {selectedCert.revoked ? 'REVOKED' : 'ACTIVE'}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-bold mb-3">Grant Access</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Viewer Address (0x...)"
                    value={grantAccess.viewer}
                    onChange={(e) => setGrantAccess({ ...grantAccess, viewer: e.target.value })}
                    className="w-full px-3 py-2 border rounded text-sm"
                  />
                  <select
                    value={grantAccess.expiresIn}
                    onChange={(e) => setGrantAccess({ ...grantAccess, expiresIn: e.target.value })}
                    className="w-full px-3 py-2 border rounded text-sm"
                  >
                    <option value="7">7 days</option>
                    <option value="30">30 days</option>
                    <option value="90">90 days</option>
                    <option value="365">1 year</option>
                  </select>
                  <button
                    onClick={handleGrantAccess}
                    className="w-full bg-blue-600 text-white py-2 px-3 rounded font-medium hover:bg-blue-700 transition text-sm"
                  >
                    Grant Access
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
