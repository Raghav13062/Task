 

import type { AppDispatch } from '@/store';
import { confirmQueuedBooking, failQueuedBooking } from '@/store/slices/consultation';
import { pushToast } from '@/store/slices/ui';
import { doctorRepository } from '@/services/consultation/repository';
import { toAppError } from '@/services/core/error';
import { logger } from '@/services/core/logger';
import { syncQueue } from './queue';

let running = false;

export const runSync = async (dispatch: AppDispatch): Promise<void> => {
  if (running) {
    return;  
  }
  running = true;

  try {
    const queue = await syncQueue.load();
    if (queue.length === 0) {
      return;
    }

    let synced = 0;
    let failed = 0;

    for (const item of queue) {
      try {
        const booking = await doctorRepository.book(item.doctorId, item.slotId);
        dispatch(confirmQueuedBooking({ pendingId: item.id, booking }));
        await syncQueue.remove(item.id);
        synced += 1;
      } catch (e) {
        const err = toAppError(e);
         
        if (err.kind === 'conflict' || err.kind === 'validation') {
          dispatch(failQueuedBooking(item.id));
          await syncQueue.remove(item.id);
          failed += 1;
        } else {
          await syncQueue.bumpAttempts(item.id);
          logger.warn('sync', 'transient error, will retry', item.id, err.kind);
          break;  
        }
      }
    }

    if (synced > 0) {
      dispatch(pushToast(`${synced} offline booking${synced > 1 ? 's' : ''} synced`, 'success'));
    }
    if (failed > 0) {
      dispatch(pushToast(`${failed} booking${failed > 1 ? 's' : ''} couldn’t be confirmed`, 'error'));
    }
  } finally {
    running = false;
  }
};
