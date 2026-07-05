 

import AsyncStorage from '@react-native-async-storage/async-storage';
import { logger } from '@/services/core/logger';

export const kv = {
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw == null ? fallback : (JSON.parse(raw) as T);
    } catch (e) {
      logger.warn('kv', 'read failed', key, e);
      return fallback;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      logger.warn('kv', 'write failed', key, e);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      logger.warn('kv', 'remove failed', key, e);
    }
  },
};
