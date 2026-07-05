 

import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';

export interface QueuedBooking {
  id: string;  
  doctorId: string;
  slotId: string;
  startsAt: string;
  createdAt: string;
  attempts: number;
}

const load = (): Promise<QueuedBooking[]> => kv.get<QueuedBooking[]>(storageKeys.syncQueue, []);
const save = (queue: QueuedBooking[]): Promise<void> => kv.set(storageKeys.syncQueue, queue);

export const syncQueue = {
  load,

  async enqueue(item: QueuedBooking): Promise<void> {
    const queue = await load();
    queue.push(item);
    await save(queue);
  },

  async remove(id: string): Promise<void> {
    const queue = await load();
    await save(queue.filter(i => i.id !== id));
  },

  async bumpAttempts(id: string): Promise<void> {
    const queue = await load();
    await save(queue.map(i => (i.id === id ? { ...i, attempts: i.attempts + 1 } : i)));
  },
};
