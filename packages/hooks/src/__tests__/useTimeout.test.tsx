import { render } from '@testing-library/react';
import { createRef, forwardRef, useImperativeHandle } from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vitest } from 'vitest';
import { useTimeout } from '../useTimeout.js';
import { validateHookValueNotChanged } from './helpers.js';

describe(`Test react hook \`${useTimeout.name}\``, () => {
  validateHookValueNotChanged('should return the same callbacks', () => {
    const { setTimeout, clearTimeout } = useTimeout();
    return [setTimeout, clearTimeout];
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

  const TestComponent = forwardRef((props: unknown, ref: React.Ref<{ clearTimeout: () => void }>) => {
    const { setTimeout, clearTimeout } = useTimeout();

    useImperativeHandle(ref, () => ({ clearTimeout }), [clearTimeout]);

    setTimeout(() => {
      timesCalled++;
    }, 0);

    return <div />;
  });

  it('should update value when mounted', () => {
    render(<TestComponent />);
    expect(timesCalled).toBe(0);

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(1);

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(1);
  });

  it('should not execute the timeout when unmounted', () => {
    const { unmount } = render(<TestComponent />);
    expect(timesCalled).toBe(0);

    unmount();

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(0);
  });

  it('should cancel timeout', () => {
    const ref = createRef<{ clearTimeout: () => void }>();
    render(<TestComponent ref={ref} />);

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(1);

    ref.current?.clearTimeout();

    vitest.runOnlyPendingTimers();
    expect(timesCalled).toBe(1);
  });
});
