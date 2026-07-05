 
import * as Keychain from 'react-native-keychain';
import { logger } from '@/services/core/logger';

export const secureStorage = {
  async set(key: string, value: string): Promise<void> {
    try {
      await Keychain.setGenericPassword(key, value, { service: key });
    } catch (e) {
      logger.warn('secureStorage', 'set failed', key, e);
    }
  },

  async get(key: string): Promise<string | null> {
    try {
      const result = await Keychain.getGenericPassword({ service: key });
      return result ? result.password : null;
    } catch (e) {
      logger.warn('secureStorage', 'get failed', key, e);
      return null;
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await Keychain.resetGenericPassword({ service: key });
    } catch (e) {
      logger.warn('secureStorage', 'remove failed', key, e);
    }
  },
};
