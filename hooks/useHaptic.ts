import { useCallback } from 'react';

export const useHaptic = () => {
  // Light vibration for standard clicks/toggles
  const triggerSelection = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10); // 10ms - crisp click
    }
  }, []);

  // Heavy vibration for destructive actions (delete, waste)
  const triggerImpact = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(40); // 40ms - heavy thud
    }
  }, []);

  // Melodic vibration for success states
  const triggerSuccess = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([10, 30, 10]); // Tat-tat pattern
    }
  }, []);

  return { triggerSelection, triggerImpact, triggerSuccess };
};