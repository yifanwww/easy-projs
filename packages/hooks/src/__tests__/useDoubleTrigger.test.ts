import { act, renderHook } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vitest } from 'vitest';
import { useDoubleTrigger } from '../useDoubleTrigger.js';
import { validateHookValueNotChanged } from './helpers.js';

const noop = () => {};

describe(`Test react hook \`${useDoubleTrigger.name}\``, () => {
  validateHookValueNotChanged('should return the same function', () => [useDoubleTrigger(noop)]);

  let dateTime = 1_000;
  let intervalId: number;

  beforeAll(() => {
    vitest.useFakeTimers();

    intervalId = window.setInterval(() => {
      dateTime++;
    }, 1);
  });

  afterAll(() => {
    vitest.useRealTimers();

    clearInterval(intervalId);
  });

  beforeEach(() => {
    vitest.spyOn(Date, 'now').mockImplementation(() => dateTime);
  });

  afterEach(() => {
    dateTime = 1_000;
  });

  it('should trigger only once', () => {
    const fn = vitest.fn(() => {});
    const { result } = renderHook(() => useDoubleTrigger(fn, 100));
    expect(fn).toHaveBeenCalledTimes(0);

    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(0);
  });

  it('should trigger multiple times', () => {
    const fn = vitest.fn(() => {});
    const { result } = renderHook(() => useDoubleTrigger(fn, 250));
    expect(fn).toHaveBeenCalledTimes(0);

    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(0);

    vitest.advanceTimersByTime(50);
    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(1);

    vitest.advanceTimersByTime(50);
    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(1);

    vitest.advanceTimersByTime(50);
    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('should work with no function', () => {
    expect(() => {
      const { result } = renderHook(() => useDoubleTrigger());
      act(() => result.current());
    }).not.toThrow();
  });
});
