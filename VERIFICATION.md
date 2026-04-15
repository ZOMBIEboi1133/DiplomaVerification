# Diploma Verification System - Verification Steps

Follow these steps to verify the system works correctly.

## Pre-Deployment Checklist

- [ ] Node.js 16+ installed
- [ ] npm or yarn installed
- [ ] Git installed
- [ ] MetaMask browser extension installed
- [ ] API keys obtained (Infura, Etherscan)
- [ ] Sepolia testnet ETH in wallet

## Smart Contract Verification

### 1. Compile Contract

```bash
npm run compile
```

**Expected Output:**
```
✔ 1 Solidity file compiled successfully
```

**Files Created:**
- `artifacts/contracts/DiplomaVerification.sol/DiplomaVerification.json`

### 2. Deploy to Sepolia

```bash
npm run deploy:sepolia
```

**Expected Output:**
```
Deploying DiplomaVerification contract...
DiplomaVerification deployed to: 0x...
Deployed by: 0x...
Waiting for block confirmation before verification...
Attempting to verify contract on Etherscan...
Contract verified on Etherscan
Deployment info saved to deployment.json
```

**Verify on Etherscan:**
- Visit: https://sepolia.etherscan.io
- Search for contract address
- Should show "Contract" and "Verified"

### 3. Test Contract Functions

```bash
npm run test
```

**Expected Output:**
```
PASS  tests/DiplomaVerification.test.ts
  ✓ Should register issuer
  ✓ Should issue certificate
  ✓ Should verify certificate
  ✓ Should grant access
  ✓ Should revoke access
  ...
```

## Frontend Verification

### 1. Install Dependencies

```bash
cd frontend
npm install
```

**Expected Output:**
```
up to date, audited X packages
```

### 2. Build Frontend

```bash
npm run build
```

**Expected Output:**
```
✓ 123 modules transformed
dist/index.html                                        1.23 KiB
dist/assets/index-XXXXXX.js                           245.67 KiB
dist/assets/index-XXXXXX.css                          12.34 KiB
✓ built in XXXms
```

**Verify build:**
```bash
ls -la dist/
```

Should contain:
- `index.html`
- `assets/` directory with JavaScript and CSS files

### 3. Start Development Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v4.4.0  ready in 234 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

### 4. Test Frontend in Browser

Open http://localhost:3000

**Checklist:**
- [ ] Page loads without errors
- [ ] Header displays correctly
- [ ] Sidebar navigation works
- [ ] Dashboard loads
- [ ] No console errors (F12)

### 5. Test Wallet Connection

1. Click "Connect Wallet"
2. MetaMask popup appears
3. Select accounts
4. Click "Connect"

**Expected Result:**
- Connected account displays in header
- Account address shows (truncated format)
- Disconnect button appears

### 6. Test Each Panel

#### Dashboard Panel
- [ ] Statistics display
- [ ] Recent certificates show
- [ ] Quick action buttons present

#### Issuer Panel
- [ ] Form fields present
- [ ] Input validation works
- [ ] Connect wallet message if disconnected

#### Student Panel
- [ ] Certificates list shows (if any)
- [ ] Can select certificate
- [ ] Grant access form works

#### Verifier Panel
- [ ] Search field present
- [ ] Verify button functional
- [ ] Results display correctly

#### Course Completion
- [ ] Form fields present
- [ ] Score slider works
- [ ] Input validation functional

## Integration Testing

### Test Scenario 1: Complete Certificate flow

```bash
# Terminal 1: Start Hardhat node
npm run node

# Terminal 2: Deploy locally
npm run deploy:local

# Terminal 3: Start frontend
cd frontend
npm run dev
```

**In Browser:**

1. Connect wallet (use first Hardhat account)
2. Go to Issuer Panel
3. Issue certificate:
   - Student: 0x70997970C51812e339D9B73b0245ad59e3c3d93e (second Hardhat account)
   - Course: Test Course (ID: 001)
   - Score: 95
4. Verify transaction in MetaMask
5. Get certificate ID from confirmation
6. Go to Verifier Panel
7. Enter certificate ID
8. Verify shows valid

**Expected Result:** ✅ Certificate issued and verified

### Test Scenario 2: Access Control

```bash
# In Browser (continuing previous scenario)

1. Switch to student wallet (in MetaMask)
2. Go to Student Panel
3. Should see issued certificate
4. Select certificate
5. Grant access:
   - Viewer: 0x8ba1f109551bD432803012645Ac136ddd64DBA72
   - Days: 30
6. Verify transaction
7. Switch to verifier account
8. Go to Verifier Panel
9. Should now be able to view certificate
10. Switch back to student
11. Revoke access
12. Verifier should see "Access denied"
```

**Expected Result:** ✅ Access control working

### Test Scenario 3: Certificate Revocation

```bash
# Continue from previous

1. Switch to issuer account
2. Go to Issuer Panel
3. List certificates issued
4. Select one
5. Click revoke
6. Confirm in MetaMask
7. Go to Verifier Panel
8. Verify same certificate
9. Should show invalid/revoked
```

**Expected Result:** ✅ Certificate revocation working

## Deployment Testing

### Test to Vercel

```bash
# Build for production
cd frontend
npm run build

# Test production build locally
npm install -g serve
serve -s dist -l 3000
```

Open http://localhost:3000

**Test:**
- [ ] Site loads
- [ ] All pages accessible
- [ ] Wallet connection works
- [ ] No console errors

### Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Deploy to Vercel

1. Go to vercel.com
2. Import from GitHub
3. Set environment variables:
   - `VITE_CONTRACT_ADDRESS=0x...`
4. Deploy

**Test Live:**
- [ ] Site accessible at Vercel URL
- [ ] All functionality works
- [ ] No errors in Vercel logs

## Performance Verification

### Frontend Performance

```bash
npm run build
# Check build size

npm run build:analyze  # if available
```

**Expected:**
- Bundle size < 300KB (gzipped)
- Page load < 2 seconds
- No console warnings

### Contract Gas Usage

```bash
npm run gas-report
```

**Expected Gas Usage:**
| Function | Gas | Status |
|----------|-----|--------|
| registerIssuer | ~45k | ✓ |
| issueCertificate | ~125k | ✓ |
| verifyCertificate | ~12k | ✓ |

## Common Issues & Solutions

### Issue: Build fails with "Cannot find module"

```bash
# Solution:
npm install
npm run compile
```

### Issue: Frontend won't connect to contract

**Check:**
1. `VITE_CONTRACT_ADDRESS` is set
2. Contract is deployed to Sepolia
3. Network is Sepolia in MetaMask
4. Check browser console for errors

### Issue: MetaMask won't connect

**Solution:**
1. Refresh page
2. Click MetaMask icon
3. Make sure account is selected
4. Try again

### Issue: Transaction fails

**Check:**
1. Have enough Sepolia ETH
2. Connected to Sepolia network
3. Account has required role
4. Input values are valid

## Final Verification Checklist

### Smart Contract ✓
- [ ] Compiles without errors
- [ ] Deploys successfully
- [ ] Verified on Etherscan
- [ ] All functions work
- [ ] Events emit correctly
- [ ] Access control enforced
- [ ] Revocation works

### Frontend ✓
- [ ] All pages load
- [ ] Navigation works
- [ ] Wallet connects
- [ ] Forms validate
- [ ] Transactions signed
- [ ] Results display
- [ ] No console errors
- [ ] Responsive design works

### Integration ✓
- [ ] Can issue certificate
- [ ] Can verify certificate
- [ ] Can grant/revoke access
- [ ] Can record completion
- [ ] All wallets work

### Deployment ✓
- [ ] Builds production version
- [ ] Deploys to Vercel
- [ ] Live site accessible
- [ ] All features work in production
- [ ] Performance acceptable

### Documentation ✓
- [ ] README complete
- [ ] Installation guide clear
- [ ] API reference accurate
- [ ] Security guide included
- [ ] Sample data provided
- [ ] Sample guide works

## Verification Complete!

If all checks pass, system is ready for:
- [ ] Production use on testnet
- [ ] Public testing
- [ ] Security audit (before mainnet)
- [ ] Mainnet deployment (after audit)

---

**Total Verification Time:** ~2 hours

**Questions?** Check README.md or docs/ folder
