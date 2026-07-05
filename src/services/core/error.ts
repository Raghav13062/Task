 
export type AppErrorKind =
  | 'offline'
  | 'timeout'
  | 'network'
  | 'notFound'
  | 'conflict'
  | 'validation'
  | 'unknown';

const DEFAULT_MESSAGE: Record<AppErrorKind, string> = {
  offline: "You're offline. Showing saved data.",
  timeout: 'The request took too long. Try again.',
  network: 'Something went wrong. Please try again.',
  notFound: "We couldn't find what you were looking for.",
  conflict: 'That action conflicts with a recent change.',
  validation: 'The data received was invalid.',
  unknown: 'Something went wrong.',
};

export class AppError extends Error {
  readonly kind: AppErrorKind;
  readonly retryable: boolean;
  readonly cause?: unknown;

  constructor(kind: AppErrorKind, message?: string, cause?: unknown) {
    super(message ?? DEFAULT_MESSAGE[kind]);
    this.name = 'AppError';
    this.kind = kind;
    this.cause = cause;
    this.retryable = kind === 'offline' || kind === 'timeout' || kind === 'network';
  }
}

 export const toAppError = (e: unknown): AppError => {
  if (e instanceof AppError) {
    return e;
  }
  if (e instanceof Error) {
    return new AppError('unknown', e.message, e);
  }
  return new AppError('unknown', undefined, e);
};

 
export interface AppErrorInfo {
  kind: AppErrorKind;
  message: string;
  retryable: boolean;
}

export const serializeError = (e: unknown): AppErrorInfo => {
  const err = toAppError(e);
  return { kind: err.kind, message: err.message, retryable: err.retryable };
};
