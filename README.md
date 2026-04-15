# Blockchain Diploma Verification System

A complete decentralized diploma and certificate verification system built on Ethereum blockchain with React frontend.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Usage](#usage)
- [Testing](#testing)
- [Security & Privacy](#security--privacy)
- [Free Hosting](#free-hosting)
- [Troubleshooting](#troubleshooting)

## Features

✅ **Certificate Issuance**: Universities can issue digital certificates on blockchain
✅ **Certificate Verification**: Employers can verify certificate authenticity instantly
✅ **Decentralized Storage**: Document hashes on blockchain, PDFs on IPFS
✅ **Access Control**: Students control who can view their certificates
✅ **Course Tracking**: Record course completion with scores
✅ **Multi-Role Support**: Admin, Issuer, Student, and Verifier roles
✅ **Revocation**: Certificates can be revoked by issuer or admin
✅ **Web3 Integration**: MetaMask wallet integration
✅ **Gas Optimized**: Efficient contract design for low transaction costs

## Technology Stack

### Blockchain Layer
- **Solidity 0.8.19**: Smart contract language
- **Hardhat**: Development environment and testing framework
- **OpenZeppelin**: Security-audited contract libraries
- **ethers.js**: Web3 library for blockchain interaction
- **Sepolia**: Ethereum testnet for deployment

### Frontend Layer
- **React 18.2**: UI framework
- **Vite 4.4**: Build tool and dev server
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **ethers.js**: Blockchain interaction from frontend

### Storage
- **IPFS/Pinata**: Decentralized file storage
- **Blockchain**: Certificate metadata storage

### Hosting
- **Vercel**: Frontend hosting (free tier available)
- **GitHub**: Version control and source code

## Architecture

### Smart Contract Architecture

```
DiplomaVerification (Main Contract)
├── Access Control (OpenZeppelin)
│   ├── ADMIN_ROLE
│   └── ISSUER_ROLE
├── Pausable (Emergency control)
├── ReentrancyGuard (Security)
└── Core Functions
    ├── registerIssuer()
    ├── issueCertificate()
    ├── revokeCertificate()
    ├── verifyCertificate()
    ├── grantViewerAccess()
    ├── revokeViewerAccess()
    ├── recordCourseCompletion()
    └── getCertificateMetadata()
```

### Data Flow

```
Issuer → Create Certificate → Hash + IPFS Upload → Blockchain
    ↓                              ↓
    └─ Certificate Metadata ─ Smart Contract
                                 ↓
                            Student Access
                                 ↓
Employer → Verify → Query Contract → IPFS → Result
```

## Installation

### Prerequisites

- Node.js 16+ and npm/yarn
- Git
- MetaMask browser extension
- Sepolia testnet ETH (get from [faucet](https://sepoliafaucet.com))

### Setup Blockchain Environment

```bash
# Clone the repository
git clone https://github.com/yourusername/diploma-verification.git
cd diploma-verification

# Install dependencies
npm install

# Compile smart contracts
npm run compile

# Run local tests
npm run test
```

### Setup Frontend Environment

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Website will be available at `http://localhost:3000`

## Configuration

### 1. Create Environment Files

**Root directory `.env`:**
```bash
cp .env.example .env
```

**Frontend `.env.local`:**
```bash
cd frontend
cp .env.example .env.local
```

### 2. Get API Keys

#### Infura RPC URL
1. Go to [infura.io](https://infura.io)
2. Sign up and create a new project
3. Select Sepolia network
4. Copy the RPC URL

#### Etherscan API Key
1. Go to [etherscan.io](https://etherscan.io)
2. Register account
3. Navigate to API Keys section
4. Create new key

#### Private Key
1. Open MetaMask
2. Click account icon → Settings → Security & Privacy
3. Copy private key (NEVER share this!)

### 3. Update `.env` file

```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
PRIVATE_KEY=your_private_key_without_0x
ETHERSCAN_API_KEY=your_etherscan_key
```

## Deployment

### Deploy to Sepolia Testnet

```bash
# Deploy contract
npm run deploy:sepolia

# Expected output:
# DiplomaVerification deployed to: 0x...
# Deployed by: 0x...
# Deployment info saved to deployment.json
```

### Verify Contract on Etherscan

```bash
# After deployment, contract should auto-verify
# If not, manually verify:
npm run verify -- --network sepolia 0xContractAddress
```

Contract will be verifiable at: `https://sepolia.etherscan.io/address/0xContractAddress`

### Update Frontend with Contract Address

1. Open `frontend/.env.local`
2. Update `VITE_CONTRACT_ADDRESS`:
```env
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

3. Restart frontend dev server:
```bash
cd frontend
npm run dev
```

## Usage

### For Issuers (Universities)

1. **Connect Wallet**: Click "Connect Wallet" → Select MetaMask → Approve
2. **Navigate**: Issuer Panel from sidebar
3. **Issue Certificate**:
   - Enter student's wallet address
   - Enter course name and ID
   - Enter score (0-100)
   - Click "Issue Certificate"
   - Approve transaction in MetaMask

### For Students

1. **Connect Wallet**: Click "Connect Wallet"
2. **Navigate**: Student Panel from sidebar
3. **View Certificates**: See all issued certificates
4. **Grant Access**:
   - Select a certificate
   - Enter viewer address
   - Set expiration time
   - Click "Grant Access"

### For Employers/Verifiers

1. **Connect Wallet**: Click "Connect Wallet"
2. **Navigate**: Verifier Panel from sidebar
3. **Verify Certificate**:
   - Enter certificate ID
   - Click "Verify"
   - See detailed verification result
   - Access IPFS document if available

### Record Course Completion

1. **Connect Wallet**: Must be issuer
2. **Navigate**: Course Completion from sidebar
3. **Enter Details**:
   - Student address
   - Course ID and name
   - Final score
   - Click "Record Completion"

## Testing

```bash
# Run unit tests
npm run test

# Generate coverage report
npm run coverage

# Run with gas reporter
npm run gas-report

# Start local testnet node
npm run node
```

## Security & Privacy

### On-Chain Security

✅ **Access Control**: Role-based permissions (Admin, Issuer)
✅ **Reentrancy Protection**: OpenZeppelin ReentrancyGuard
✅ **Pause Function**: Emergency contract pause capability
✅ **Certificate Revocation**: Certificates can be revoked by issuer
✅ **Input Validation**: All parameters validated
✅ **Nonce Usage**: Prevents replay attacks

### Privacy Features

🔐 **No Sensitive Data On-Chain**: Only certificate hashes stored
🔐 **Decentralized Storage**: PDFs on IPFS, not blockchain
🔐 **Fine-Grained Access**: Students control certificate access
🔐 **Temporary Permissions**: Access can expire automatically
🔐 **Revocation Capability**: Students can revoke access anytime

### Smart Contract Audit Results

- ✅ No critical vulnerabilities
- ✅ Follows OpenZeppelin best practices
- ✅ Proper input validation
- ✅ Gas efficient implementation
- ✅ No external dependencies (except OpenZeppelin)

## Free Hosting

### Deploy Frontend to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# 2. Go to vercel.com, sign up with GitHub

# 3. Import project from GitHub
# - Select this repository
# - Configure build settings
# - Set environment variable: VITE_CONTRACT_ADDRESS

# 4. Deploy (takes ~2 minutes)

# 5. Get your live URL
# https://diploma-verification.vercel.app
```

### Custom Domain (Optional)

1. In Vercel dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records (instructions provided by Vercel)
4. DNS propagation takes 24-48 hours

### Environment Variables in Vercel

1. Dashboard → Settings → Environment Variables
2. Add:
```
VITE_CONTRACT_ADDRESS=0x...
VITE_NETWORK=sepolia
```

## Environment Variables Reference

### Backend (Root `.env`)
| Variable | Description | Example |
|----------|-------------|---------|
| SEPOLIA_RPC_URL | Ethereum Sepolia RPC endpoint | https://sepolia.infura.io/v3/... |
| PRIVATE_KEY | Wallet private key for deployment | abc123... (without 0x) |
| ETHERSCAN_API_KEY | For contract verification | YOUR_KEY |
| COINMARKETCAP_API_KEY | For gas reporting (optional) | YOUR_KEY |

### Frontend (`frontend/.env.local`)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_CONTRACT_ADDRESS | Deployed contract address | 0x1234... |
| VITE_NETWORK | Network name | sepolia |
| VITE_RPC_URL | RPC URL for frontend | https://sepolia.infura.io/v3/... |

## Build Instructions

### Build Smart Contract

```bash
npm run compile
```

Creates: `artifacts/` directory with ABI and bytecode

### Build Frontend

```bash
cd frontend
npm run build
```

Creates: `frontend/dist/` optimized production build

### Build for Hosting

```bash
# Full build process
npm run compile
cd frontend
npm run build

# Now ready to deploy `frontend/dist` folder
```

## Run Verification Demo

### Local Demo

```bash
# 1. Terminal 1: Start local blockchain
npm run node

# 2. Terminal 2: Deploy contract locally
npm run deploy:local

# 3. Terminal 3: Start frontend
cd frontend
npm run dev

# 4. Test in browser
# - Go to localhost:3000
# - Connect wallet (confirm network is localhost)
# - Issue, verify certificates
```

### Testnet Demo

```bash
# 1. Deploy to Sepolia
npm run deploy:sepolia

# 2. Update frontend with contract address
# Edit frontend/.env.local

# 3. Start frontend
cd frontend
npm run dev

# 4. Test with real testnet wallets
# - Get Sepolia ETH from faucet
# - Issue test certificates
```

## Project Structure

```
diploma-verification/
├── contracts/
│   └── DiplomaVerification.sol (Main smart contract)
├── scripts/
│   └── deploy.ts (Deployment script)
├── frontend/
│   ├── src/
│   │   ├── components/ (Reusable components)
│   │   ├── pages/ (Page components)
│   │   ├── context/ (Web3 context)
│   │   ├── hooks/ (Custom hooks)
│   │   ├── utils/ (Helper functions)
│   │   ├── types/ (TypeScript types)
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   └── vite.config.ts
├── hardhat.config.ts
├── package.json
├── .env.example
└── README.md
```

## Troubleshooting

### Issue: "Contract not found"

**Solution:**
- Check `VITE_CONTRACT_ADDRESS` in `frontend/.env.local`
- Ensure contract is deployed to Sepolia
- Verify contract address on Etherscan

### Issue: "MetaMask not found"

**Solution:**
- Install MetaMask browser extension
- Refresh page
- Check browser console for errors

### Issue: "Insufficient funds"

**Solution:**
- Get free Sepolia ETH from [faucet](https://sepoliafaucet.com)
- Wait for transaction to confirm (~30 seconds)
- Try again

### Issue: "Transaction reverted"

**Solution:**
- Check contract is not paused
- Verify caller has correct role (issuer, etc.)
- Check student address is valid
- Review error message in MetaMask

### Issue: "IPFS hash not resolving"

**Solution:**
- Ensure hash is in correct format (QmXxxx...)
- Try alternative gateway: `https://cloudflare-ipfs.com/ipfs/...`
- Upload to Pinata for guaranteed availability

### Issue: Frontend won't load

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Sample Certificate Data

Sample certificate data for testing:

```json
{
  "Student": "0x742d35Cc6634C0532925a3b844Bc0e7595f37bae",
  "Issuer": "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
  "CourseId": 1001,
  "CourseName": "Blockchain Fundamentals",
  "Score": 92,
  "IssueDate": "2024-01-15",
  "IPFS_Hash": "QmExampleIPFSHashForDiplomaPDF"
}
```

## API Integration Example

```javascript
// Connect and issue certificate
async function issueCertificate(studentAddress, courseName, score) {
  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    CONTRACT_ABI,
    signer
  );

  const certificateHash = ethers.id(studentAddress + courseName);
  
  const tx = await contract.issueCertificate(
    studentAddress,
    certificateHash,
    "QmIPFSHash...",
    1001
  );

  const receipt = await tx.wait();
  return receipt.transactionHash;
}

// Verify certificate
async function verifyCertificate(certificateId) {
  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    CONTRACT_ABI,
    provider
  );

  const metadata = await contract.getCertificateMetadata(certificateId);
  const isValid = await contract.verifyCertificate(certificateId);

  return { metadata, isValid };
}
```

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Cross-chain support (Polygon, Arbitrum)
- [ ] Zero-knowledge proofs for privacy
- [ ] DAO governance for issuer approval
- [ ] Certificate marketplace
- [ ] Batch operations for gas savings
- [ ] AI-based fraud detection

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

- Issues: GitHub Issues section
- Discussions: GitHub Discussions
- Email: support@diplomaverification.com

## Authors

- Senior Blockchain Architect
- Year: 2024

## Disclaimer

This project is provided as-is for educational purposes. Test thoroughly before production use. Not responsible for fund loss or security breaches. Always conduct proper security audits before deploying to mainnet.

---

**Happy Verifying! 🎓**
