import { jwtVerify } from 'jose'

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'change-this-secret')

export interface JWTPayload {
  userId: string
  email: string
  role: string
  [key: string]: string
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const verified = await jwtVerify(token, secret)
    return verified.payload as unknown as JWTPayload
  } catch (err) {
    return null
  }
}

// Note: createToken/signing should remain in server-side auth module where SignJWT is available
