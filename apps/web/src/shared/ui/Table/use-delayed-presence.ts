'use client';

import { usePresence } from 'motion/react';
import { useEffect } from 'react';

import { HEIGHT_TRANSITION_MS } from './config';

export const useDelayedPresence = () => {
  const [isPresent, safeToRemove] = usePresence();

  useEffect(() => {
    if (isPresent) return;

    const timeoutId = setTimeout(safeToRemove, HEIGHT_TRANSITION_MS);
    return () => clearTimeout(timeoutId);
  }, [isPresent, safeToRemove]);

  return isPresent;
};
