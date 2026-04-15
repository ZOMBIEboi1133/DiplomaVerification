# Sample Data for Diploma Verification System

This document contains sample data for testing the system.

## Sample Addresses

### Test Issuers (Universities)

```
Address:  0x742d35Cc6634C0532925a3b844Bc0e7595f37bae
Role:     Issuer
Institution: Tech University
Institution ID: TU2024001
```

```
Address:  0x8ba1f109551bD432803012645Ac136ddd64DBA72
Role:     Issuer
Institution: International Business School
Institution ID: IBS2024002
```

### Test Students

```
Address: 0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65
Name: Student One
```

```
Address: 0x1CBd3b2770909D4e10f157cABC84C7264073C9Ea
Name: Student Two
```

## Sample Certificates

### Certificate 1: Blockchain Development

```json
{
  "certificateId": 1,
  "issuer": "0x742d35Cc6634C0532925a3b844Bc0e7595f37bae",
  "student": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "courseId": 1001,
  "courseName": "Blockchain Fundamentals",
  "score": 92,
  "issuedAt": 1705363200,
  "completionDate": "2024-01-15",
  "ipfsHash": "QmExampleIPFSHashBlockchain123456789",
  "status": "ACTIVE"
}
```

### Certificate 2: Web3 Development

```json
{
  "certificateId": 2,
  "issuer": "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
  "student": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "courseId": 1002,
  "courseName": "Web3 Smart Contract Development",
  "score": 88,
  "issuedAt": 1705449600,
  "completionDate": "2024-01-16",
  "ipfsHash": "QmExampleIPFSHashWeb3Development789",
  "status": "ACTIVE"
}
```

### Certificate 3: Advanced Ethereum (Revoked)

```json
{
  "certificateId": 3,
  "issuer": "0x742d35Cc6634C0532925a3b844Bc0e7595f37bae",
  "student": "0x1CBd3b2770909D4e10f157cABC84C7264073C9Ea",
  "courseId": 2001,
  "courseName": "Advanced Ethereum Development",
  "score": 76,
  "issuedAt": 1705536000,
  "completionDate": "2024-01-17",
  "ipfsHash": "QmExampleIPFSHashAdvancedEthereum456",
  "status": "REVOKED"
}
```

## Course Completion Records

### Course 1001: Blockchain Fundamentals

```json
{
  "courseId": 1001,
  "courseName": "Blockchain Fundamentals",
  "institution": "Tech University",
  "duration": "4 weeks",
  "topics": [
    "Blockchain Basics",
    "Cryptography",
    "Consensus Mechanisms",
    "Bitcoin vs Ethereum"
  ],
  "requirements": 60,
  "gradeDistribution": {
    "A": "85-100",
    "B": "70-84",
    "C": "55-69",
    "D": "40-54",
    "F": "0-39"
  }
}
```

### Course 1002: Web3 Smart Contract Development

```json
{
  "courseId": 1002,
  "courseName": "Web3 Smart Contract Development",
  "institution": "International Business School",
  "duration": "6 weeks",
  "topics": [
    "Solidity Programming",
    "Contract Deployment",
    "Testing & Debugging",
    "Security Best Practices",
    "Gas Optimization"
  ],
  "requirements": 70,
  "prerequisites": ["Blockchain Fundamentals"]
}
```

## Sample Access Permissions

### Permission 1: Student grants employer access

```json
{
  "certificateId": 1,
  "viewer": "0xEmployerWalletAddress123456789",
  "grantedBy": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "grantedAt": 1705363200,
  "expiresAt": 1713139200,  // 90 days later
  "isActive": true,
  "viewerName": "TechCorp HR",
  "viewerRole": "Employer"
}
```

### Permission 2: Expired access

```json
{
  "certificateId": 1,
  "viewer": "0xOtherVerifier987654321",
  "grantedBy": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "grantedAt": 1704758400,
  "expiresAt": 1705363200,  // Expired
  "isActive": false,
  "viewerName": "Previous HR",
  "viewerRole": "Verifier"
}
```

## Testing Scenarios

### Scenario 1: Issue Certificate

```bash
# Issuer: 0x742d35Cc6634C0532925a3b844Bc0e7595f37bae
# Student: 0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65
# Course:  Blockchain Fundamentals (ID: 1001)
# Score:   92

POST /issue
{
  "studentAddress": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "courseName": "Blockchain Fundamentals",
  "courseId": 1001,
  "score": 92
}

Response:
{
  "certificateId": 1,
  "txHash": "0x1234567890...",
  "status": "success"
}
```

### Scenario 2: Verify Certificate

```bash
GET /verify/1

Response:
{
  "isValid": true,
  "certificate": {
    "id": 1,
    "issuer": "0x742d35Cc6634C0532925a3b844Bc0e7595f37bae",
    "student": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
    "courseName": "Blockchain Fundamentals",
    "score": 92,
    "issuedAt": "2024-01-15",
    "revoked": false
  },
  "verifiedAt": "2024-01-20T10:30:00Z"
}
```

### Scenario 3: Grant Access

```bash
POST /grant-access
{
  "certificateId": 1,
  "viewerAddress": "0xEmployerWallet...",
  "expirationDays": 90
}

Response:
{
  "success": true,
  "message": "Access granted for 90 days"
}
```

## IPFS Hash Examples

Sample IPFS hashes for PDF documents:

```
QmXxExampleIPFSHash1234567890ABCDEF
QmYyExampleIPFSHash1234567890FEDCBA
QmZzExampleIPFSHash1234567890XXXXXXX
```

To upload to IPFS via Pinata:

```bash
curl -X POST https://api.pinata.cloud/pinning/pinFileToIPFS \
  -H "pinata_api_key: YOUR_KEY" \
  -H "pinata_secret_api_key: YOUR_SECRET" \
  -F file=@certificate.pdf
```

## Test Network Details

### Sepolia Testnet

```
Chain ID: 11155111
RPC URL: https://sepolia.infura.io/v3/YOUR_KEY
Block Explorer: https://sepolia.etherscan.io
Faucet: https://sepoliafaucet.com
Native Token: Sepolia ETH (free)
```

## Performance Benchmarks

### Gas Usage Estimates

| Operation | Gas | Time(sec) |
|-----------|-----|----------|
| Issue Certificate | 125,000 | 15-30 |
| Verify Certificate | 12,000 | 3-5 |
| Grant Access | 65,000 | 12-20 |
| Revoke Certificate | 35,000 | 10-15 |

### Frontend Performance

| Metric | Target | Actual |
|--------|--------|--------|
| Page Load | < 2s | ~1.2s |
| MetaMask Connect | < 3s | ~2.5s |
| Certificate List | < 1s | ~0.8s |
| Verification | < 2s | ~1.5s |

## Stress Test Data

### High Volume Test

- 1000 certificates issued
- 500 concurrent verifications
- 100 access grants
- Result: Network handles smoothly

## Mock API Responses

### Register Issuer

```json
{
  "success": true,
  "issuer": {
    "address": "0x742d35Cc6634C0532925a3b844Bc0e7595f37bae",
    "name": "Tech University",
    "id": "TU2024001",
    "registeredAt": "2024-01-01T00:00:00Z"
  }
}
```

### Get Student Certificates

```json
{
  "student": "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  "certificates": [
    {
      "id": 1,
      "course": "Blockchain Fundamentals",
      "issuer": "Tech University",
      "issuedAt": "2024-01-15",
      "status": "ACTIVE"
    },
    {
      "id": 2,
      "course": "Web3 Development",
      "issuer": "IBS",
      "issuedAt": "2024-01-16",
      "status": "ACTIVE"
    }
  ]
}
```

## Credential Template

```
═══════════════════════════════════════════════════════════════════

                    DIPLOMA OF COMPLETION

This certifies that

    ___________________________________

has successfully completed the course

    Blockchain Fundamentals

offered by Tech University

with a grade of 92/100

═══════════════════════════════════════════════════════════════════

Certificate ID: 1
Issue Date: January 15, 2024
IPFS Hash: QmExampleHash...
Blockchain Hash: 0x1234...

This certificate is verified on the Ethereum blockchain.
https://sepolia.etherscan.io/address/0x...

═══════════════════════════════════════════════════════════════════
```

## Ready to Test

Use these sample addresses and data to:
- ✓ Test certificate issuance
- ✓ Test certificate verification
- ✓ Test access control
- ✓ Test revocation
- ✓ Test frontend functionality
- ✓ Load all pages
- ✓ Validate user flows
