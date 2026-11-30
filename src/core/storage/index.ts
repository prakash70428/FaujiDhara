import { appStorage } from './localStorage';

/**
 * Tiny key-value store for device-only settings (language, onboarding hints).
 * Never throws: if storage is unavailable (private mode, server render), it just forgets.
 */
export const kv = {
  get(key: string): string | null {
    try {
      return appStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      appStorage?.setItem(key, value);
    } catch {
      // best effort
    }
  },
};

/** Also used by the Supabase client to keep the login session. */
export { appStorage };
