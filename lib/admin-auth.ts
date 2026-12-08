import crypto from 'crypto';

interface ClaimedCredential {
  saltHex: string;
  hashHex: string;
  claimedAt: string;
}

interface AdminAuthStore {
  signingSecret: Buffer;
  claimed: ClaimedCredential | null;
  revokedTokens: Set<string>;
  failedAttempts: Map<string, { count: number; resetAt: number }>;
}

const globalForAdminAuth = globalThis as unknown as {
  __nejAdminAuthStore?: AdminAuthStore;
};

function getAuthStore(): AdminAuthStore {
  if (!globalForAdminAuth.__nejAdminAuthStore) {
    const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
    const signingSecret = envSecret
      ? crypto.createHash('sha256').update(envSecret).digest()
      : crypto.randomBytes(32);

    globalForAdminAuth.__nejAdminAuthStore = {
      signingSecret,
      claimed: null,
      revokedTokens: new Set<string>(),
      failedAttempts: new Map<string, { count: number; resetAt: number }>(),
    };
  }
  return globalForAdminAuth.__nejAdminAuthStore;
}

const TOKEN_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
const RATE_LIMIT_WINDOW_MS = 1000 * 60 * 15; // 15 minutes
const MAX_FAILED_ATTEMPTS = 10;

export function getAdminAuthMode(): 'env' | 'claimed' | 'unclaimed' {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    return 'env';
  }
  const store = getAuthStore();
  if (store.claimed) {
    return 'claimed';
  }
  return 'unclaimed';
}

export function claimFirstRunAdminPassword(password: string): boolean {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    return false;
  }

  const store = getAuthStore();
  if (store.claimed) {
    return false;
  }

  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64);
  store.claimed = {
    saltHex: salt.toString('hex'),
    hashHex: derived.toString('hex'),
    claimedAt: new Date().toISOString(),
  };
  return true;
}

export function verifyAdminPassword(candidate: string): boolean {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    const candidateDigest = crypto
      .createHash('sha256')
      .update(candidate)
      .digest();
    const expectedDigest = crypto
      .createHash('sha256')
      .update(envPass)
      .digest();
    return crypto.timingSafeEqual(candidateDigest, expectedDigest);
  }

  const store = getAuthStore();
  if (!store.claimed) {
    return false;
  }

  const salt = Buffer.from(store.claimed.saltHex, 'hex');
  const expected = Buffer.from(store.claimed.hashHex, 'hex');
  const derived = crypto.scryptSync(candidate, salt, 64);
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

export function checkRateLimit(clientKey: string): boolean {
  const store = getAuthStore();
  const now = Date.now();
  const entry = store.failedAttempts.get(clientKey);
  if (!entry || now > entry.resetAt) {
    return true;
  }
  return entry.count < MAX_FAILED_ATTEMPTS;
}

export function recordFailedAttempt(clientKey: string): void {
  const store = getAuthStore();
  const now = Date.now();
  const existing = store.failedAttempts.get(clientKey);
  if (!existing || now > existing.resetAt) {
    store.failedAttempts.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return;
  }
  existing.count += 1;
}

export function clearFailedAttempts(clientKey: string): void {
  const store = getAuthStore();
  store.failedAttempts.delete(clientKey);
}

export function issueAdminSessionToken(): { token: string; expiresAt: string } {
  const store = getAuthStore();
  const now = Date.now();
  const exp = now + TOKEN_TTL_MS;
  const payload = {
    jti: crypto.randomBytes(16).toString('hex'),
    role: 'admin',
    iat: now,
    exp,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', store.signingSecret)
    .update(payloadB64)
    .digest('base64url');

  return {
    token: `${payloadB64}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export function verifyAdminBearerToken(
  authHeader: string | null
): { valid: boolean; jti?: string } {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { valid: false };
  }
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false };
  }

  const [payloadB64, providedSig] = parts;
  const store = getAuthStore();
  const expectedSig = crypto
    .createHmac('sha256', store.signingSecret)
    .update(payloadB64)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as { jti?: string; role?: string; exp?: number };

    if (
      parsed.role !== 'admin' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return { valid: false };
    }
    if (Date.now() > parsed.exp) {
      return { valid: false };
    }
    if (store.revokedTokens.has(parsed.jti)) {
      return { valid: false };
    }
    return { valid: true, jti: parsed.jti };
  } catch {
    return { valid: false };
  }
}

export function revokeAdminToken(authHeader: string | null): void {
  const verification = verifyAdminBearerToken(authHeader);
  if (verification.valid && verification.jti) {
    const store = getAuthStore();
    store.revokedTokens.add(verification.jti);
  }
}
