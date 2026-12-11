import {test, expect, jest} from '@jest/globals';
import {renderHook, act} from '@testing-library/react';
import {useTimer} from './useTimer';

jest.useFakeTimers()

test("После первой итерации выбирается короткий перерыв", () => {
  const { result } = renderHook(() => useTimer());
});