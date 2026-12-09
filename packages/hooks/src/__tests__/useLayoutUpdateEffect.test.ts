import { renderHook } from '@testing-library/react';
import { describe, expect, it, vitest } from 'vitest';
import { useLayoutUpdateEffect } from '../useLayoutUpdateEffect.js';

describe(`Test react hook \`${useLayoutUpdateEffect.name}\``, () => {
  it('should run effect on update', () => {
    const effect = vitest.fn<React.EffectCallback>();

    const { rerender } = renderHook(() => useLayoutUpdateEffect(effect));
    expect(effect).not.toHaveBeenCalled();

    rerender();
    expect(effect).toHaveBeenCalledTimes(1);
  });

  it('should run cleanup on unmount', () => {
    const cleanup = vitest.fn<() => void>();
    const effect = vitest.fn<React.EffectCallback>().mockReturnValue(cleanup);
    const hook = renderHook(() => useLayoutUpdateEffect(effect));

    hook.rerender();
    hook.unmount();

    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
