import jwt from 'jsonwebtoken';

interface AuthTokenPayload {
  userId: string;
  email: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'dev-jwt-secret-change-in-production';

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
}

// Links to a stored trace or screenshot are opened by a plain browser tab or by
// trace.playwright.dev, neither of which can send an Authorization header. So
// the link itself carries a short-lived token for that one file. It uses its own
// secret so that a file token can never pass as a login token, or the reverse.
const FILE_TOKEN_SECRET = `${JWT_SECRET}:file-link`;

export type FileKind = 'traces' | 'images';

export function signFileToken(kind: FileKind, testResultId: string): string {
  return jwt.sign({ kind, testResultId }, FILE_TOKEN_SECRET, { expiresIn: '1h' });
}

export function isValidFileToken(token: unknown, kind: FileKind, testResultId: string): boolean {
  if (typeof token !== 'string') {
    return false;
  }
  try {
    const payload = jwt.verify(token, FILE_TOKEN_SECRET) as { kind?: string; testResultId?: string };
    return payload.kind === kind && payload.testResultId === testResultId;
  } catch {
    return false;
  }
}

export type { AuthTokenPayload };
