import type { Integer } from '@easy-lib/types';
import { useCallback, useEffect, useRef } from 'react';
import { useForceUpdate } from './useForceUpdate.js';

/**
 * @param countdown Seconds to count down. Zero or a negative value stops and resets the countdown.
 */
export type SetCountdown = (countdown: number) => void;

/** Returns the remaining seconds rounded up and a function to start, restart, or stop the countdown. */
export function useCountdown(): [Integer, SetCountdown] {
  const intervalIdRef = useRef<number>(undefined);
  const targetTimeRef = useRef(0);
  const remainTimeRef = useRef(0);

  const forceUpdate = useForceUpdate();

  const setCountdown = useCallback(
    (countdown: number) => {
      // Stop the countdown
      window.clearInterval(intervalIdRef.current);

      if (countdown <= 0) {
        if (remainTimeRef.current !== 0) {
          remainTimeRef.current = 0;
          forceUpdate();
        }
      } else {
        targetTimeRef.current = Date.now() / 1000 + countdown;

        const remainTime = Math.max(0, Math.ceil(countdown));
        if (remainTime !== remainTimeRef.current) {
          remainTimeRef.current = remainTime;
          forceUpdate();
        }

        intervalIdRef.current = window.setInterval(() => {
          const newRemainTime = Math.max(0, Math.ceil(targetTimeRef.current - Date.now() / 1000));
          if (newRemainTime !== remainTimeRef.current) {
            remainTimeRef.current = newRemainTime;
            forceUpdate();
          }

          if (remainTimeRef.current === 0) window.clearInterval(intervalIdRef.current);
        }, 50);
      }
    },
    [forceUpdate],
  );

  useEffect(() => {
    return () => window.clearInterval(intervalIdRef.current);
  }, []);

  return [remainTimeRef.current, setCountdown];
}
