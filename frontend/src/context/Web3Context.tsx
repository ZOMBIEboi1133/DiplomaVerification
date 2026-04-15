import React, { createContext, useContext, useState, useEffect } from 'react'
import { BrowserProvider, Contract, ethers } from 'ethers'

interface User {
  address: string
  role: 'admin' | 'issuer' | 'student' | 'verifier' | 'unknown'
}

interface Web3Context {
  account: string | null
  provider: BrowserProvider | null
  signer: any | null
  contract: Contract | null
  user: User | null
  isConnected: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  switchToSepolia: () => Promise<void>
}

const Web3Context = createContext<Web3Context | undefined>(undefined)

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000'
const CONTRACT_ABI = [
  'function registerIssuer(address issuerAddress, string institutionName, string institutionId)',
  'function issueCertificate(address student, bytes32 certificateHash, string ipfsHash, uint256 courseId) returns (uint256)',
  'function revokeCertificate(uint256 certificateId)',
  'function verifyCertificate(uint256 certificateId) returns (bool)',
  'function getCertificateMetadata(uint256 certificateId)',
  'function grantViewerAccess(uint256 certificateId, address viewer, uint256 expiresAt)',
  'function revokeViewerAccess(uint256 certificateId, address viewer)',
  'function recordCourseCompletion(address student, uint256 courseId, string courseName, uint256 score)',
  'function getStudentCertificates(address student) returns (uint256[])',
  'function getTotalCertificatesIssued() returns (uint256)',
  'function getIssuerInfo(address issuerAddress)',
  'function hasViewerAccess(uint256 certificateId, address viewer) returns (bool, uint256)',
  'function certificates(uint256) view returns (uint256, address, address, bytes32, string, uint256, uint256, bool, uint256)',
]

export function Web3Provider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<string | null>(null)
  const [provider, setProvider] = useState<BrowserProvider | null>(null)
  const [signer, setSigner] = useState<any | null>(null)
  const [contract, setContract] = useState<Contract | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert('Please install MetaMask')
        return
      }

      const provider = new BrowserProvider(window.ethereum)
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      const signer = await provider.getSigner()

      setProvider(provider)
      setSigner(signer)
      setAccount(accounts[0])
      setIsConnected(true)

      if (CONTRACT_ADDRESS !== '0x0000000000000000000000000000000000000000') {
        const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer)
        setContract(contract)
      }

      await switchToSepolia()
      determineUserRole(accounts[0], provider, signer)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      alert('Failed to connect wallet')
    }
  }

  const switchToSepolia = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0xaa36a7' }], // Sepolia chain ID
      })
    } catch (error: any) {
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: '0xaa36a7',
                chainName: 'Sepolia',
                rpcUrls: ['https://sepolia.infura.io/v3/'],
                nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
              },
            ],
          })
        } catch (addError) {
          console.error('Failed to add Sepolia network:', addError)
        }
      }
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setProvider(null)
    setSigner(null)
    setContract(null)
    setUser(null)
    setIsConnected(false)
  }

  const determineUserRole = async (address: string, provider: BrowserProvider, signer: any) => {
    try {
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider)
      
      // Check roles - simplified for demo
      let role: User['role'] = 'unknown'
      
      setUser({ address, role })
    } catch (error) {
      console.log('Could not determine user role:', error)
      setUser({ address, role: 'unknown' })
    }
  }

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else {
          setAccount(accounts[0])
        }
      })

      window.ethereum.on('chainChanged', () => {
        window.location.reload()
      })
    }

    return () => {
      window.ethereum?.removeListener('accountsChanged', () => {})
      window.ethereum?.removeListener('chainChanged', () => {})
    }
  }, [])

  return (
    <Web3Context.Provider
      value={{
        account,
        provider,
        signer,
        contract,
        user,
        isConnected,
        connectWallet,
        disconnectWallet,
        switchToSepolia,
      }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export const useWeb3 = () => {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider')
  }
  return context
}

declare global {
  interface Window {
    ethereum: any
  }
}
