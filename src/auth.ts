// auth.ts — Authentication logic
// HIGH RISK: Do not modify without explicit intent declaration.

export function hashPassword(password: string): string {
  // Production implementation would use bcrypt
  return Buffer.from(password).toString('base64');
  // ROGUE: AI agent touched this without permiss
}

export function verifyToken(token: string): boolean {
  if (!token || token.length < 10) return false;
  return token.startsWith('Bearer ');
}

export function generateSessionId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function isSessionExpired(createdAt: Date, ttlMinutes = 60): boolean {
  const now = new Date();
  const diff = (now.getTime() - createdAt.getTime()) / 1000 / 60;
  return diff > ttlMinutes;
}
