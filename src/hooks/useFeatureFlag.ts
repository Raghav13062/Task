import { featureFlags, FeatureFlags } from '@/config/flags';
export const useFeatureFlag = (key: keyof FeatureFlags): boolean => featureFlags[key];
