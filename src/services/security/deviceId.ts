 

import { secureStorage } from '@/services/storage/secure';

const DEVICE_ID_KEY = 'amrutam.deviceId';

const generate = (): string => `dev_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;

export const ensureDeviceId = async (): Promise<string> => {
  const existing = await secureStorage.get(DEVICE_ID_KEY);
  if (existing) {
    return existing;
  }
  const id = generate();
  await secureStorage.set(DEVICE_ID_KEY, id);
  return id;
};
