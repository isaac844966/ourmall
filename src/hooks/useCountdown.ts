import { useState, useEffect, useRef, useCallback } from 'react';

export function useCountdown(expiresAt: number | null, onExpire?: () => void) {
  const [remaining, setRemaining] = useState(() =>
    expiresAt ? Math.max(0, expiresAt - Date.now()) : 0,
  );
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;
  const hasFiredRef = useRef(false);

  useEffect(() => {
    if (!expiresAt) return;

    hasFiredRef.current = false;
    const update = () => {
      const r = Math.max(0, expiresAt - Date.now());
      setRemaining(r);
      if (r <= 0 && !hasFiredRef.current) {
        hasFiredRef.current = true;
        onExpireRef.current?.();
      }
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

  const isExpired = remaining <= 0;
  const totalSeconds = Math.floor(remaining / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { remaining, hours, minutes, seconds, isExpired };
}
