# Diploma Verification System - Complete Deployment Guide

## Overview

This guide brings your Blockchain Diploma Verification system to production:

1. GitHub repository setup
2. Smart contract deployment (Sepolia)  
3. Frontend deployment (Vercel)
4. Domain configuration
5. Post-deployment monitoring

---

## Part 1: GitHub Repository Setup

### Step 1.1: Create Repository

```bash
# Navigate to project directory
cd diploma-verification

# Initialize git if not already done
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Blockchain diploma verification system"
```

### Step 1.2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `diploma-verification`
3. Description: "Blockchain-based diploma and certificate verification system"
4. Choose: Public (for open source) or Private
5. Click "Create repository"

### Step 1.3: Push to GitHub

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/diploma-verification.git

# Rename branch to main if needed
git branch -M main

# Push code
git push -u origin main
```

### Step 1.4: GitHub Settings

1. Go to repository Settings → Security
2. Enable branch protection for main:
   - Require pull request reviews
   - Require status checks to pass
3. Settings → Secrets and variables → Actions
4. Add only public information (use .env for secrets)

---

## Part 2: Smart Contract Deployment

### Step 2.1: Prepare Deployment

```bash
# Verify contract compiles
npm run compile

# Run tests
npm run test

# Check gas usage
npm run gas-report
```

### Step 2.2: Deploy to Sepolia

```bash
# Set environment variables in .env
# SEPOLIA_RPC_URL=https://...
# PRIVATE_KEY=your_key
# ETHERSCAN_API_KEY=your_key

# Deploy
npm run deploy:sepolia
```

**Output will show:**
```
DiplomaVerification deployed to: 0x...
Deployment info saved to deployment.json
```

### Step 2.3: Verify Contract

**Option A: Automatic (during deployment)**
The deployment script attempts automatic verification.

**Option B: Manual Verification**
```bash
npm run verify -- --network sepolia 0xContractAddress
```

**Check Verification:**
1. Go to https://sepolia.etherscan.io
2. Search contract address
3. Should show "Contract" label with green checkmark

### Step 2.4: Save Deployment Info

Create `deployment.sepolia.json`:
```json
{
  "contract": "0xDeployedAddress...",
  "deployer": "0xDeployerAddress...",
  "network": "sepolia",
  "chainId": 11155111,
  "deployedAt": "2024-01-20T10:00:00Z",
  "verifiedAt": "https://sepolia.etherscan.io/address/0x..."
}
```

---

## Part 3: Frontend Deployment to Vercel

### Step 3.1: Prepare Frontend

```bash
# Build production frontend
cd frontend
npm run build

# Verify build
ls -la dist/
```

### Step 3.2: Update Contract Address

Edit `frontend/.env.local`:
```env
VITE_CONTRACT_ADDRESS=0xYourDeployedContract
VITE_NETWORK=sepolia
VITE_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
```

### Step 3.3: Create Vercel Account

1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel access to GitHub

### Step 3.4: Deploy to Vercel

**Option A: Via Vercel Dashboard (Recommended)**

1. Dashboard → Add New → Project
2. Import Git Repository
3. Select `diploma-verification`
4. Framework Preset: Vite
5. Build Command: `npm run build` (in frontend directory)
6. Output Directory: `frontend/dist`
7. Environment Variables:
   ```
   VITE_CONTRACT_ADDRESS=0x...
   VITE_NETWORK=sepolia
   ```
8. Click "Deploy"

**Option B: Via Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

### Step 3.5: Deployment Complete

**Success Output:**
```
✓ Production: https://diploma-verification.vercel.app
✓ Git: github.com/username/diploma-verification
✓ Commit: abc1234
```

**Verify Deployment:**
- Visit the provided URL
- Wallet connection works
- All pages load
- No console errors

### Step 3.6: Auto-Deployment Setup

Vercel automatically deploys on git push:

```bash
# Make changes locally
git add .
git commit -m "Update frontend"
git push origin main

# Vercel deploys automatically (~2 minutes)
```

---

## Part 4: Custom Domain Setup (Optional)

### Step 4.1: Purchase Domain

Options:
- Namecheap
- GoDaddy  
- Google Domains
- Cloudflare

### Step 4.2: Configure in Vercel

1. Vercel Dashboard → Project Settings → Domains
2. Add Domain: `diploma-verification.com`
3. Copy DNS Records provided by Vercel
4. Go to domain registrar settings
5. Update nameservers or CNAME records
6. Wait 24-48 hours for propagation

### Step 4.3: Verify Setup

```bash
# Check DNS propagation
nslookup diploma-verification.com

# Should resolve to Vercel
```

### Step 4.4: SSL Certificate

Vercel automatically provisions free SSL certificate:
- Automatic HTTPS enabled
- Certificate renewal automatic

---

## Part 5: Environment Configuration

### Step 5.1: Vercel Environment Variables

1. Project Settings → Environment Variables
2. Add per environment (Preview, Production):

```env
# Production
VITE_CONTRACT_ADDRESS=0x...
VITE_NETWORK=sepolia

# Preview (stage)  
VITE_CONTRACT_ADDRESS=0x... (testnet address)

# Development
VITE_CONTRACT_ADDRESS=0x... (localhost)
```

### Step 5.2: GitHub Secrets

1. Repository Settings → Secrets and variables → Actions
2. For deployment automation (if using Actions):

```
VERCEL_TOKEN=xxx
VERCEL_ORG_ID=xxx
VERCEL_PROJECT_ID=xxx
```

---

## Part 6: Continuous Deployment

### Step 6.1: GitHub Actions

Vercel automatically creates workflows. Check:
- `.github/workflows/`
- Deploy on push to main
- Logs available in GitHub Actions tab

### Step 6.2: Manual Deployment

If needed:
```bash
# Deploy from CLI
vercel --prod
```

### Step 6.3: Rollback

```bash
# Revert to previous deployment
git revert HEAD
git push origin main
# Vercel redeploys previous version
```

---

## Part 7: Post-Deployment Monitoring

### Step 7.1: Uptime Monitoring

**Option A: Vercel Analytics** (Built-in)
- Dashboard shows uptime & performance
- No additional setup needed

**Option B: UptimeRobot**
1. Go to https://uptimerobot.com
2. Add new monitor → HTTPS
3. Website URL: your Vercel domain
4. Monitor every 5 minutes
5. Alert via email

### Step 7.2: Error Tracking

**Option A: Vercel Logs**
```bash
vercel logs --prod
```

**Option B: Sentry Integration**
1. Sign up at https://sentry.io
2. Create new project → React
3. Add DSN to frontend `.env`
4. Runtime errors auto-reported

### Step 7.3: Performance Monitoring

- Use Vercel Analytics
- Check Web Vitals
- Monitor API response times
- Track blockchain query times

---

## Part 8: Maintenance

### Step 8.1: Regular Updates

```bash
# Update dependencies
npm update
cd frontend && npm update

# Run tests
npm run test

# Commit and push
git add .
git commit -m "Update dependencies"
git push origin main
```

### Step 8.2: Beta Testing

Before mainnet deployment:

```bash
# Create beta branch
git checkout -b beta/mainnet
# Make changes for mainnet
# Deploy to Vercel with beta domain
# Test thoroughly
```

### Step 8.3: Contract Upgrades

If upgrading contract:
1. Deploy new contract to testnet
2. Test thoroughly
3. Deploy to Sepolia
4. Update `VITE_CONTRACT_ADDRESS`
5. Deploy frontend v2

---

## Part 9: Production Security Checklist

- [ ] Private keys never committed
- [ ] `.env` files in `.gitignore`
- [ ] API keys hidden in environment variables
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Branch protection enabled
- [ ] Contract verified on Etherscan
- [ ] Security audit completed
- [ ] Rate limiting considered
- [ ] Monitoring configured
- [ ] Backup procedures documented

---

## Part 10: Scaling to Mainnet

### Prerequisites for Mainnet

1. **Security Audit**
   - Professional firm review
   - No critical vulnerabilities
   - Cost: $5k-$50k
   - Duration: 2-4 weeks

2. **Insurance**
   - Smart contract insurance
   - Bug bounty program
   - Coverage: $100k-$1M+

3. **Testing**
   - Major testnet testing
   - Stress tests
   - Security tests

### Mainnet Deployment

```bash
# Update hardhat.config.ts for mainnet
# MAINNET_RPC_URL=https://eth-mainnet.xxx
# MAINNET_PRIVATE_KEY=xxx

# Deploy
npm run deploy:mainnet

# Verify
npm run verify -- --network mainnet 0xAddress
```

### Mainnet Frontend

1. Create new Vercel domain
2. Point to mainnet contract address
3. Update frontend environment
4. Deploy with warning message

---

## Troubleshooting

### Deployment Fails

```bash
# Check logs
vercel logs --prod

# Rebuild
vercel rebuild

# Redeploy
vercel --prod
```

### Contract Not Verified

```bash
# Manual verification after 5 minutes
npm run verify -- --network sepolia 0xContractAddress

# Check Etherscan API responses
# Try again if rate limited
```

### DNS Not Resolving

```bash
# Verify DNS Records
nslookup your-domain.com

# Check Vercel DNS settings
# Wait full 48 hours if recently updated
```

### High Gas Costs

- Consider Layer 2: Polygon, Arbitrum
- Or wait for lower network congestion
- Optimize contract if needed

---

## Cost Estimates (Monthly)

| Service | Free Tier | Paid Tier | Cost |
|---------|-----------|-----------|------|
| Vercel | 100GB bandwidth | - | $0-$25 |
| GitHub | ✓ Unlimited | Pro option | $0-$25 |
| Domain | - | .com | $10-$15 |
| Monitoring | - | UptimeRobot | $0-$10 |
| **Total** | **$0** | **$20-$50** |

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Docs**: https://docs.github.com
- **Etherscan**: https://etherscan.io/apis
- **Ethereum DevOps**: https://ethereum.org/en/developers/
- **Community**: Ethereum Discord, Reddit r/ethereum

---

## Final Checklist

### Before Going Live

- [ ] Code reviewed
- [ ] All tests passing
- [ ] Contract deployed to Sepolia
- [ ] Contract verified on Etherscan
- [ ] Frontend builds without errors
- [ ] All features tested
- [ ] Environment variables configured
- [ ] Domain setup complete (if custom)
- [ ] Monitoring configured
- [ ] Backup plan ready
- [ ] Documentation Complete
- [ ] Team trained

### Going Live

```bash
# Final push
git add .
git commit -m "Ready for production"
git push origin main
# Wait for Vercel deployment
# Notify users
# Monitor closely first 24-48 hours
```

---

## Success! 🚀

Your Diploma Verification System is now:
- ✅ In GitHub (version-controlled)
- ✅ Deployed on Sepolia (testnet)
- ✅ Live on Vercel (production)
- ✅ Verified on Etherscan
- ✅ Monitored for uptime
- ✅ Ready for testing

**Next Steps:**
1. Conduct security audit
2. Beta testing with users
3. Plan mainnet migration
4. Scale to production

---

**Questions?** Refer to README.md or check documentation folder.

**Congratulations!** You've successfully deployed a complete blockchain application. 🎓
