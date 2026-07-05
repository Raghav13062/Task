 

import { env } from '@/config/env';

type Level = 'debug' | 'info' | 'warn' | 'error';

const ORDER: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const minLevel: Level = env.name === 'prod' ? 'warn' : 'debug';

const emit = (level: Level, scope: string, args: unknown[]) => {
  if (ORDER[level] < ORDER[minLevel]) {
    return;
  }
  console[level === 'debug' ? 'log' : level](`[${scope}]`, ...args);
};

export const logger = {
  debug: (scope: string, ...args: unknown[]) => emit('debug', scope, args),
  info: (scope: string, ...args: unknown[]) => emit('info', scope, args),
  warn: (scope: string, ...args: unknown[]) => emit('warn', scope, args),
  error: (scope: string, ...args: unknown[]) => emit('error', scope, args),
};
