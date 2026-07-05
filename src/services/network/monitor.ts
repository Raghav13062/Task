import NetInfo from '@react-native-community/netinfo';
import type { AppDispatch } from '@/store';
import { setOnline } from '@/store/slices/networkSlice';
import { logger } from '@/services/core/logger';

 
export const startNetworkMonitor = (dispatch: AppDispatch, onReconnect?: () => void) => {
  let wasOnline = true;

  return NetInfo.addEventListener(state => {
    const online = Boolean(state.isConnected && state.isInternetReachable !== false);
    dispatch(setOnline(online));

    if (online && !wasOnline) {
      logger.info('network', 'back online — triggering sync');
      onReconnect?.();
    }
    wasOnline = online;
  });
};
