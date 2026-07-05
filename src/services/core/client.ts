 

import { env } from '@/config/env';
import { AppError } from './error';

const between = (min: number, max: number) => min + Math.random() * (max - min);
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

async function delay(): Promise<void> {
  const ms = between(env.api.latencyMinMs, env.api.latencyMaxMs);
   if (ms > env.api.timeoutMs) {
    await wait(env.api.timeoutMs);
    throw new AppError('timeout');
  }
  await wait(ms);
}

function maybeFail(): void {
  if (Math.random() < env.api.failureRate) {
    throw new AppError('network');
  }
}

export const shouldCorrupt = (): boolean => Math.random() < env.api.corruptRate;

 export async function respond<T>(produce: () => T): Promise<T> {
  await delay();
  maybeFail();
  return produce();
}
