import { act, render } from '@testing-library/react';
import { useLayoutEffect } from 'react';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vitest } from 'vitest';
import { useCountdown } from '../useCountdown.js';
import { validateHookValueNotChanged } from './helpers.js';

describe(`Test react hook \`${useCountdown.name}\``, () => {
  validateHookValueNotChanged('should return the same function', () => [useCountdown()[1]]);

  let dateTime = 0;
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
    dateTime = 0;
  });

  it('should rerender while counting down', () => {
    let renderCount = 0;

    function TestComponent() {
      const [, setCountdown] = useCountdown();
      useLayoutEffect(() => setCountdown(5), [setCountdown]);
      renderCount++;
      return <div />;
    }

    expect(renderCount).toBe(0);
    render(<TestComponent />);
    expect(renderCount).toBe(2);

    // need 50 extra milliseconds to ensure the countdown has started
    act(() => vitest.advanceTimersByTime(50));
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(3);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(4);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(5);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(6);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(7);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(7);
  });

  it('should not rerender after unmount', () => {
    let renderCount = 0;

    function TestComponent() {
      const [, setCountdown] = useCountdown();
      useLayoutEffect(() => {
        setCountdown(5_000);
      }, [setCountdown]);
      renderCount++;
      return <div />;
    }

    expect(renderCount).toBe(0);
    const { unmount } = render(<TestComponent />);
    expect(renderCount).toBe(2);

    // need 50 extra milliseconds to ensure the countdown has started
    act(() => vitest.advanceTimersByTime(50));
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(3);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(4);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(5);

    unmount();

    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(5);
    act(() => vitest.advanceTimersByTime(1000));
    expect(renderCount).toBe(5);
  });
});
