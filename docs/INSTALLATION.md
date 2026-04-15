# Diploma Verification System - Installation & Setup Guide

## Quick Start (5 minutes)

### 1. Prerequisites Installation

```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version (should be 8+)
npm --version

# If not installed, download from nodejs.org
```

### 2. Clone Repository

```bash
git clone https://github.com/yourusername/diploma-verification.git
cd diploma-verification
```

### 3. Install Dependencies

```bash
npm install
cd frontend && npm install && cd ..
```

### 4. Configure Environment

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env.local
```

Edit `.env`:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
PRIVATE_KEY=your_wallet_private_key
ETHERSCAN_API_KEY=your_etherscan_key
```

### 5. Deploy Contract

```bash
npm run deploy:sepolia
# Copy the contract address from output
```

### 6. Update Frontend

Edit `frontend/.env.local`:
```
VITE_CONTRACT_ADDRESS=0x...
```

### 7. Run Frontend

```bash
cd frontend
npm run dev
# Open browser to http://localhost:3000
```

## Detailed Setup

### Get Required API Keys

#### Infura (RPC Provider)
1. Go to https://infura.io
2. Sign up for free account
3. Create new project → Select Sepolia
4. Copy Endpoints → HTTPS URL
5. Add to `.env` as `SEPOLIA_RPC_URL`

#### Etherscan (Contract Verification)
1. Go to https://sepolia.etherscan.io
2. Click "Sign up" for account
3. Go to API Keys
4. Create new API key
5. Add to `.env` as `ETHERSCAN_API_KEY`

#### MetaMask Wallet
1. Install MetaMask browser extension
2. Create new wallet or import existing
3. Save recovery phrase (BACKUP SAFELY)
4. Click account → settings → show private key
5. Copy private key (without 0x prefix)
6. Add to `.env` as `PRIVATE_KEY`

### Compile Contracts

```bash
npm run compile
```

Outputs go to `artifacts/` directory:
- ABI in `artifacts/contracts/DiplomaVerification.sol/DiplomaVerification.json`
- Bytecode included in ABI

### Deploy to Sepolia

```bash
npm run deploy:sepolia
```

Successful output:
```
Deploying DiplomaVerification contract...
DiplomaVerification deployed to: 0x1234567890123456789012345678901234567890
Deployed by: 0xabcdefabcdefabcdefabcdefabcdefabcdefabcd
Waiting for block confirmation before verification...
Attempting to verify contract on Etherscan...
Contract verified on Etherscan
Deployment info saved to deployment.json
```

### Start Development Server

```bash
cd frontend
npm run dev
```

Server output:
```
VITE v4.4.0 ready in 234 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

Open http://localhost:3000 in browser

### Connect Wallet

1. Click "Connect Wallet" button
2. MetaMask popup appears
3. Review permission request
4. Click "Connect"
5. Confirm you're on Sepolia testnetwork

## Troubleshooting

### Error: "Cannot find module 'hardhat'"

```bash
npm install --save-dev hardhat
# or reinstall all:
rm -rf node_modules package-lock.json
npm install
```

### Error: "SEPOLIA_RPC_URL not found"

```bash
# Make sure .env file exists and has content:
cat .env

# Should show:
SEPOLIA_RPC_URL=https://...
```

### Error:  "Insufficient funds"

1. Go to https://sepoliafaucet.com
2. Enter your wallet address
3. Claim free Sepolia ETH
4. Wait 30 seconds for confirmation
5. Try again

### Error: "Contract address is 0x000..."

1. Check deployment was successful
2. Look at `deployment.json` file
3. Verify address in Etherscan: https://sepolia.etherscan.io/address/0x...

### Frontend won't connect to contract

1. Verify `VITE_CONTRACT_ADDRESS` is set in `frontend/.env.local`
2. Check contract is deployed to Sepolia
3. Check browser console for errors (F12)
4. Restart frontend dev server

### MetaMask network not Sepolia

1. Click network dropdown in MetaMask
2. Click "Add Network" if Sepolia not listed
3. Enter:
   - Name: Sepolia Testnet
   - RPC URL: https://sepolia.infura.io/v3/
   - Chain ID: 11155111
4. Save and select

## Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

Creates `frontend/dist/` folder

### Deploy to Vercel

```bash
# Option 1: Via Vercel CLI
npm install -g vercel
vercel --prod

# Option 2: Via GitHub (automatic)
git push origin main
# Vercel auto-deploys on git push
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=frontend/dist
```

### Deploy to Own Server

```bash
# Copy dist folder to server:
scp -r frontend/dist/* user@server:/var/www/diploma-verification/
```

## Testing

### Unit Tests

```bash
npm run test
```

### Coverage Report

```bash
npm run coverage
```

### Gas Report

```bash
npm run gas-report
```

### Local Testnet

```bash
# Terminal 1: Start local node
npm run node

# Terminal 2: Deploy locally
npm run deploy:local

# Terminal 3: Start frontend
cd frontend && npm run dev
```

## File Structure After Setup

```
diploma-verification/
├── artifacts/                    # Compiled contracts
├── cache/                        # Hardhat cache
├── contracts/
│   └── DiplomaVerification.sol  # Main contract
├── frontend/
│   ├── dist/                    # Production build
│   ├── src/                     # Source code
│   ├── node_modules/
│   ├── index.html
│   └── package.json
├── scripts/
│   └── deploy.ts                # Deployment script
├── docs/
│   └── SECURITY.md              # Security analysis
├── .env                         # Configuration (private)
├── deployment.json              # Deployment info
├── hardhat.config.ts
├── package.json
├── README.md
└── PROJECT_PLAN.md
```

## Next Steps

1. ✅ Complete basic setup
2. ☐ Deploy contract to Sepolia
3. ☐ Test issuing certificates
4. ☐ Test verification
5. ☐ Test access control
6. ☐ Deploy frontend to Vercel
7. ☐ Set up custom domain (optional)
8. ☐ Consider professional audit before mainnet

## Getting Help

- **Smart Contract Issues**: Check Hardhat docs
- **Frontend Issues**: Check Vite and React docs
- **Web3 Issues**: Check ethers.js documentation
- **Blockchain Issues**: Use Sepolia testnet Discord or Ethereum Stack Exchange
- **Vercel Deployment**: Check Vercel documentation

## Development Tips

### Hot Reload

Frontend automatically reloads on file changes

### Access Contract ABI

```javascript
import abi from '../artifacts/contracts/DiplomaVerification.sol/DiplomaVerification.json'
const contractAbi = abi.abi
```

### Debugging Frontend

```javascript
// Add to browser console (F12)
console.log(window.ethereum)  // Check MetaMask
```

### Debugging Contracts

```bash
npm run test -- --grep "test name"
```

Ready to go! 🚀
