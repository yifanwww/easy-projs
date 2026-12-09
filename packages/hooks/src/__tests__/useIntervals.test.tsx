import { render } from '@testing-library/react';
import { createRef, forwardRef, useImperativeHandle, useRef } from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vitest } from 'vitest';
import { useIntervals } from '../useIntervals.js';
import { validateHookValueNotChanged } from './helpers.js';

const time = 10;

describe(`Test react hook \`${useIntervals.name}\``, () => {
  validateHookValueNotChanged('should return the same callbacks', () => {
    const { setInterval, clearInterval } = useIntervals();
    return [setInterval, clearInterval];
  });

  // Initialization
  let timesCalled = 0;

  beforeAll(() => {
    vitest.useFakeTimers();
  });

  afterAll(() => {
    vitest.useRealTimers();
  });

  afterEach(() => {
    timesCalled = 0;
  });

  const TestComponent = forwardRef((props: unknown, ref: React.Ref<{ clearInterval: () => void }>) => {
    const { setInterval, clearInterval } = useIntervals();
    const { current: state } = useRef<{ id: number }>({ id: 0 });

    useImperativeHandle(
      ref,
      () => ({
        clearInterval: () => clearInterval(state.id),
      }),
      [clearInterval, state],
    );

    state.id = setInterval(() => {
      timesCalled++;
    }, time);

    return <div />;
  });

  it('should update value when mounted', () => {
    render(<TestComponent />);
    expect(timesCalled).toBe(0);

    vitest.advanceTimersByTime(time);
    expect(timesCalled).toBe(1);

    vitest.advanceTimersByTime(time);
    expect(timesCalled).toBe(2);
  });

  it('should not execute the interval when unmounted', () => {
    const { unmount } = render(<TestComponent />);
    expect(timesCalled).toBe(0);

    unmount();

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(0);
  });

  it('should cancel intervals', () => {
    const ref = createRef<{ clearInterval: () => void }>();
    render(<TestComponent ref={ref} />);

    vitest.advanceTimersByTime(time);
    expect(timesCalled).toBe(1);

    ref.current?.clearInterval();

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(1);
  });
});
