import { useEffect, useState } from 'react';
import { ensureDeviceId } from '@/services/security/deviceId';

 export const useDeviceId = (): string | null => {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    ensureDeviceId().then(value => {
      if (alive) {
        setId(value);
      }
    });
    return () => {
      alive = false;
    };
  }, []);
  return id;
};
