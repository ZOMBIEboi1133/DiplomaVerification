# Diploma Verification System - API Reference

This document describes the available functions and how to use them.

## Smart Contract Functions

### 1. registerIssuer

Register a new university or institution as a certificate issuer.

**Access**: Admin only  
**Parameters**:
- `issuerAddress` (address): Wallet address of the institution
- `institutionName` (string): Name of the institution
- `institutionId` (string): Unique institution identifier

**Example**:
```javascript
const tx = await contract.registerIssuer(
  "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
  "International Business School",
  "IBS2024001"
);
await tx.wait();
```

---

### 2. issueCertificate

Issue a new certificate to a student.

**Access**: Registered and active issuers  
**Parameters**:
- `student` (address): Wallet address of the student
- `certificateHash` (bytes32): Hash of certificate data
- `ipfsHash` (string): IPFS hash of the certificate PDF
- `courseId` (uint256): ID of the completed course

**Returns**: Certificate ID

**Example**:
```javascript
const certificateHash = ethers.id("student_address" + "course_id");
const tx = await contract.issueCertificate(
  "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  certificateHash,
  "QmExampleIPFSHash...",
  1001
);
const receipt = await tx.wait();
const certificateId = 1; // From event logs
```

---

### 3. revokeCertificate

Revoke a certificate.

**Access**: Certificate issuer or admin  
**Parameters**:
- `certificateId` (uint256): ID of the certificate to revoke

**Example**:
```javascript
const tx = await contract.revokeCertificate(1);
await tx.wait();
console.log("Certificate revoked");
```

---

### 4. verifyCertificate

Verify if a certificate is valid.

**Access**: Anyone with permission  
**Parameters**:
- `certificateId` (uint256): ID of the certificate to verify

**Returns**: Boolean (true if valid and not revoked)

**Example**:
```javascript
const isValid = await contract.verifyCertificate(1);
console.log("Certificate valid:", isValid);
```

---

### 5. getCertificateMetadata

Get complete metadata of a certificate.

**Access**: Certificate owner, issuer, or those with granted access  
**Parameters**:
- `certificateId` (uint256): ID of the certificate

**Returns**: Certificate struct with all details

**Example**:
```javascript
const metadata = await contract.getCertificateMetadata(1);
console.log("Issuer:", metadata.issuer);
console.log("Student:", metadata.student);
console.log("Course ID:", metadata.courseId);
console.log("Issued At:", new Date(metadata.issuedAt * 1000));
console.log("Revoked:", metadata.revoked);
console.log("Score:", metadata.completionScore);
```

---

### 6. grantViewerAccess

Grant access to view a certificate to another address.

**Access**: Certificate owner (student)  
**Parameters**:
- `certificateId` (uint256): ID of the certificate
- `viewer` (address): Address to grant access to
- `expiresAt` (uint256): Unix timestamp when access expires

**Example**:
```javascript
const expirationTime = Math.floor(Date.now() / 1000) + (90 * 24 * 3600); // 90 days
const tx = await contract.grantViewerAccess(
  1,
  "0xEmployerAddress...",
  expirationTime
);
await tx.wait();
console.log("Access granted for 90 days");
```

---

### 7. revokeViewerAccess

Revoke access to view a certificate.

**Access**: Certificate owner (student)  
**Parameters**:
- `certificateId` (uint256): ID of the certificate
- `viewer` (address): Address to revoke access from

**Example**:
```javascript
const tx = await contract.revokeViewerAccess(1, "0xEmployerAddress...");
await tx.wait();
console.log("Access revoked");
```

---

### 8. recordCourseCompletion

Record that a student completed a course.

**Access**: Registered issuers  
**Parameters**:
- `student` (address): Student's wallet address
- `courseId` (uint256): ID of the course
- `courseName` (string): Name of the course
- `score` (uint256): Score achieved (0-100)

**Example**:
```javascript
const tx = await contract.recordCourseCompletion(
  "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65",
  1001,
  "Blockchain Fundamentals",
  92
);
await tx.wait();
```

---

### 9. getStudentCertificates

Get all certificates for a student.

**Access**: Admin or the student themselves  
**Parameters**:
- `student` (address): Student's wallet address

**Returns**: Array of certificate IDs

**Example**:
```javascript
const certificateIds = await contract.getStudentCertificates(
  "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65"
);
console.log("Student has", certificateIds.length, "certificates");
certificateIds.forEach(id => console.log("Certificate:", id));
```

---

## React Component API

### useWeb3 Hook

Access Web3 context in components.

```javascript
import { useWeb3 } from '../context/Web3Context'

function MyComponent() {
  const {
    account,           // User's wallet address
    isConnected,      // Boolean: wallet connected
    contract,         // Ethers contract instance
    connectWallet,    // Function to connect
    disconnectWallet  // Function to disconnect
  } = useWeb3()

  return (
    <div>
      {isConnected ? (
        <p>Connected: {account}</p>
      ) : (
        <button onClick={connectWallet}>Connect</button>
      )}
    </div>
  )
}
```

---

### Header Component

```javascript
import { Header } from '../components/Header'

<Header />
```

Features:
- Wallet connection button
- Account address display
- Automatic network switching

---

### Sidebar Component

```javascript
import { Sidebar } from '../components/Sidebar'

<Sidebar currentPage="dashboard" onPageChange={setPage} />
```

---

## Frontend Pages

### Dashboard
- Statistics display
- Recent certificates
- Quick actions
- Welcome information

### IssuerPanel
- Issue new certificates
- View issued certificates
- Manage certificates
- Form validation

### StudentPanel
- View personal certificates
- Grant access to certificates
- Manage access permissions
- Certificate details

### VerifierPanel
- Search certificates
- Verify authenticity
- View verification results
- Access IPFS documents

### CourseCompletion
- Record course completion
- Track student progress
- Score management
- Completion history

---

## Utility Functions

### formatAddress

```javascript
import { formatAddress } from '../utils/helpers'

const short = formatAddress("0x1234567890123456789012345678901234567890")
// Returns: "0x1234...7890"
```

### formatHash

```javascript
const hashShort = formatHash("QmVeryLongIPFSHashHere...")
// Returns: "QmVeryLong...ere"
```

### formatDate

```javascript
const dateStr = formatDate(1705363200)
// Returns: "January 15, 2024"
```

### isValidAddress

```javascript
const valid = isValidAddress("0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65")
// Returns: true
```

---

## Events

Smart contract emits the following events for monitoring:

### IssuerRegistered
```
event IssuerRegistered(address indexed issuerAddress, string institutionName, string institutionId)
```

### CertificateIssued
```
event CertificateIssued(
  uint256 indexed certificateId,
  address indexed issuer,
  address indexed student,
  bytes32 certificateHash,
  string ipfsHash,
  uint256 issuedAt
)
```

### CertificateRevoked
```
event CertificateRevoked(uint256 indexed certificateId, address indexed issuer)
```

### CertificateVerified
```
event CertificateVerified(uint256 indexed certificateId, address indexed verifier, bool isValid)
```

### ViewerAccessGranted
```
event ViewerAccessGranted(
  uint256 indexed certificateId,
  address indexed student,
  address indexed viewer,
  uint256 expiresAt
)
```

### ViewerAccessRevoked
```
event ViewerAccessRevoked(uint256 indexed certificateId, address indexed student, address indexed viewer)
```

### CourseCompletionRecorded
```
event CourseCompletionRecorded(
  uint256 indexed courseId,
  address indexed student,
  string courseName,
  uint256 score
)
```

---

## Error Handling

Common error messages and solutions:

| Error | Cause | Solution |
|-------|-------|----------|
| "Must have admin role" | Not authorized | Use admin account |
| "Must have issuer role" | Not registered issuer | Ask admin to register |
| "Certificate does not exist" | Invalid ID | Check certificate ID |
| "Access denied" | No permission | Request access from student |
| "Insufficient funds" | Low balance | Get testnet ETH |
| "User rejected transaction" | User canceled | Approve in MetaMask |
| "Network mismatch" | Wrong blockchain | Switch to Sepolia |

---

## Example: Complete Flow

```javascript
import { useWeb3 } from '../context/Web3Context'
import { ethers } from 'ethers'

function CompleteExample() {
  const { contract, account, isConnected } = useWeb3()

  const issueAndVerify = async () => {
    if (!contract || !isConnected) return

    // Step 1: Issue certificate
    const studentAddr = "0x15d34AAf54267DB7d7c367839AAf71A00a2C6A65"
    const certificateHash = ethers.id(studentAddr + "1001")
    
    const issueTx = await contract.issueCertificate(
      studentAddr,
      certificateHash,
      "QmExampleIPFSHash",
      1001
    )
    const issueReceipt = await issueTx.wait()
    console.log("Issued:", issueReceipt.hash)

    // Step 2: Get certificate ID from event (simplified)
    const certificateId = 1

    // Step 3: Verify certificate
    const isValid = await contract.verifyCertificate(certificateId)
    console.log("Valid:", isValid)

    // Step 4: Get metadata
    const metadata = await contract.getCertificateMetadata(certificateId)
    console.log("Course ID:", metadata.courseId)

    // Step 5: Grant access
    const expiresAt = Math.floor(Date.now() / 1000) + (30 * 24 * 3600)
    const accessTx = await contract.grantViewerAccess(
      certificateId,
      "0xVerifierAddress",
      expiresAt
    )
    await accessTx.wait()
    console.log("Access granted")
  }

  return <button onClick={issueAndVerify}>Test Full Flow</button>
}
```

---

## Rate Limiting

No built-in rate limiting in smart contract. Networks apply:
- Sepolia: ~15 seconds per block
- No transaction limit per address

For production, implement external rate limiting.

---

## Pagination

For large certificate lists, implement pagination:

```javascript
const ITEMS_PER_PAGE = 10

function getPage(allCertificates, pageNumber) {
  const start = pageNumber * ITEMS_PER_PAGE
  const end = start + ITEMS_PER_PAGE
  return allCertificates.slice(start, end)
}
```

---

**For more information, see the README and project documentation.**
