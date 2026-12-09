import { savedLang } from './i18n/I18nProvider';
import { translate } from './i18n/translate';
import type { Lang } from './i18n/types';

/**
 * One error type for the whole app.
 *
 * Supabase, the network, and our own validation all throw different shapes of errors.
 * The data layer converts every one of them to AppError, so the UI only ever handles
 * one shape and can show a friendly message from `code`.
 */
export type AppErrorCode =
  | 'NETWORK' // internet nahi hai / server tak nahi pahunche
  | 'UNAUTHORIZED' // login nahi hai ya session khatam
  | 'FORBIDDEN' // login hai par permission nahi
  | 'NOT_FOUND'
  | 'VALIDATION' // user ne galat input diya
  | 'RATE_LIMITED' // bahut jaldi-jaldi try kiya (jaise OTP baar-baar maanga)
  | 'CONFIG' // developer setup adhoora hai (jaise .env.local nahi bana)
  | 'UNKNOWN';

export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly cause?: unknown;

  constructor(code: AppErrorCode, message: string, cause?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.cause = cause;
  }
}

/** Converts anything that was thrown into an AppError. */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (error instanceof TypeError && /network|fetch/i.test(error.message)) {
    return new AppError('NETWORK', error.message, error);
  }
  const message = error instanceof Error ? error.message : String(error);
  return new AppError('UNKNOWN', message, error);
}

/** A friendly message for the user, in the app language (texts live in core/i18n/messages). */
export function getUserMessage(error: unknown, lang: Lang = savedLang()): string {
  return translate(lang, `error.${toAppError(error).code}`);
}
