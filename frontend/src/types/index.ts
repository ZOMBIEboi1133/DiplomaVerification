export interface Certificate {
  id: number
  issuer: string
  student: string
  certificateHash: string
  ipfsHash: string
  courseId: number
  issuedAt: number
  revoked: boolean
  completionScore: number
}

export interface Issuer {
  issuerAddress: string
  institutionName: string
  institutionId: string
  registeredAt: number
  isActive: boolean
}

export interface CourseCompletion {
  courseId: number
  courseName: string
  completionDate: number
  score: number
  transcriptHash: string
}

export interface AccessPermission {
  viewer: string
  expiresAt: number
  isActive: boolean
}

export interface VerificationResult {
  isValid: boolean
  certificate?: Certificate
  issuer?: Issuer
  message: string
}
