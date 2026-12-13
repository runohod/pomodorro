import { test, expect, jest } from "@jest/globals";
import { renderHook, act } from "@testing-library/react";
import { useTimer } from "./useTimer";
import { beforeEach, afterEach } from "@jest/globals";

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
});

test("После первой итерации выбирается короткий перерыв", () => {
  const { result } = renderHook(() => useTimer());
  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(1500000);
  });
  expect(result.current.mode).toBe("shortBreak");
  expect(result.current.status).toBe("ready");
  expect(result.current.remainingSeconds).toBe(300);
  expect(result.current.completedInCycle).toBe(1);

  act(() => {
    jest.advanceTimersByTime(60000);
  });
  expect(result.current.remainingSeconds).toBe(300);
  expect(result.current.completedInCycle).toBe(1);
});

test("Полный цикл + возврат в начальное состояние", () => {
  const { result } = renderHook(() => useTimer());
  for (let step = 1; step <= 3; step += 1) {

    act(() => {
      result.current.toggleTimer();
    });
    act(() => {
      jest.advanceTimersByTime(1500000);
    });
    expect(result.current.mode).toBe("shortBreak");
    expect(result.current.status).toBe("ready");
    expect(result.current.remainingSeconds).toBe(300);
    expect(result.current.completedInCycle).toBe(step);

    act(() => {
      result.current.toggleTimer();
    });

    act(() => {
      jest.advanceTimersByTime(300000);
    });
    expect(result.current.mode).toBe("focus");
    expect(result.current.status).toBe("ready");
    expect(result.current.remainingSeconds).toBe(1500);
    expect(result.current.completedInCycle).toBe(step);
  }

  act(() => {
    result.current.toggleTimer();
  });

  act(() => {
    jest.advanceTimersByTime(1500000);
  });

  expect(result.current.mode).toBe("longBreak");
  expect(result.current.status).toBe("ready");
  expect(result.current.remainingSeconds).toBe(900);
  expect(result.current.completedInCycle).toBe(4);

  act(() => {
    result.current.toggleTimer();
  });

  act(() => {
    jest.advanceTimersByTime(900000);
  });
  expect(result.current.mode).toBe("focus");
  expect(result.current.status).toBe("ready");
  expect(result.current.remainingSeconds).toBe(1500);
  expect(result.current.completedInCycle).toBe(0);
});
