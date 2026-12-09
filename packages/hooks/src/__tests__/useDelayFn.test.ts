import { act, renderHook } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vitest } from 'vitest';
import { useDelayFn } from '../useDelayFn.js';
import { validateHookValueNotChanged } from './helpers.js';

const noop = () => {};

describe(`Test react hook \`${useDelayFn.name}\``, () => {
  validateHookValueNotChanged('should return the same function', () => [useDelayFn(noop)]);

  beforeAll(() => {
    vitest.useFakeTimers();
  });

  afterAll(() => {
    vitest.useRealTimers();
  });

  it('should trigger only once', () => {
    const fn = vitest.fn(() => {});
    const { result } = renderHook(() => useDelayFn(fn, 500));
    expect(fn).toHaveBeenCalledTimes(0);

    act(() => result.current());

    expect(fn).toHaveBeenCalledTimes(0);
    vitest.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
    vitest.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should trigger multiple times', () => {
    const fn = vitest.fn(() => {});
    const { result } = renderHook(() => useDelayFn(fn, 500));
    expect(fn).toHaveBeenCalledTimes(0);

    act(() => result.current());

    expect(fn).toHaveBeenCalledTimes(0);
    vitest.advanceTimersByTime(250);
    expect(fn).toHaveBeenCalledTimes(0);

    act(() => result.current());

    expect(fn).toHaveBeenCalledTimes(0);
    vitest.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
    vitest.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should work with no delay function', () => {
    expect(() => {
      const { result } = renderHook(() => useDelayFn());
      act(() => result.current());
    }).not.toThrow();
  });

  it('should not execute fn after unmount', () => {
    const fn = vitest.fn(() => {});
    const { result, unmount } = renderHook(() => useDelayFn(fn, 500));

    act(() => result.current());
    expect(fn).toHaveBeenCalledTimes(0);

    vitest.advanceTimersByTime(250);
    unmount();
    vitest.advanceTimersByTime(250);

    expect(fn).toHaveBeenCalledTimes(0);
    vitest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(0);
  });
});
