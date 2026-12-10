const key = 'traceops:auth-feedback';

export const authFeedbackMessages = {
  'signed-in': 'Signed in successfully. Welcome back.',
  'workspace-created': 'Your workspace has been created.',
  'email-verified': 'Email verified successfully. Sign in to continue.',
  'workspace-verified': 'Email verified. Your workspace is ready.',
} as const;

type AuthFeedbackCode = keyof typeof authFeedbackMessages;

// Full navigation rechecks the server session. Store only a fixed message code.
export function queueAuthFeedback(code: AuthFeedbackCode) {
  try { sessionStorage.setItem(key, JSON.stringify({ code, expiresAt: Date.now() + 60_000 })); } catch { /* Feedback must not interrupt authentication. */ }
}

export function consumeAuthFeedback(): string | null {
  try {
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (typeof value.expiresAt !== 'number' || value.expiresAt <= Date.now() || !Object.prototype.hasOwnProperty.call(authFeedbackMessages, value.code)) return null;
    return authFeedbackMessages[value.code as AuthFeedbackCode];
  } catch { return null; }
}
