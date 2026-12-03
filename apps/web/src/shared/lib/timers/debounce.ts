const DEFAULT_DELAY = 500;

export const debounce = <TArgs extends unknown[], TReturn = void>(
  func: (...args: TArgs) => TReturn,
  delay: number = DEFAULT_DELAY
): ((...args: TArgs) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: TArgs): void => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};
