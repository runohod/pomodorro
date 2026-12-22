import { test, expect, jest } from "@jest/globals";
import { renderHook, act } from "@testing-library/react";
import { useTimer } from "./useTimer";
import { beforeEach, afterEach } from "@jest/globals";

beforeEach(() => {
  jest.useFakeTimers();
  localStorage.clear();
});
afterEach(() => {
  jest.useRealTimers();
});

test("После первой итерации выбирается короткий перерыв", () => {
  jest.setSystemTime(new Date(2026, 9, 21, 12));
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
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });

  act(() => {
    jest.advanceTimersByTime(60000);
  });
  expect(result.current.remainingSeconds).toBe(300);
  expect(result.current.completedInCycle).toBe(1);
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });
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

test("Дневная статистика учитывает завершённые фокусы и сохраняется при сбросе", () => {
  jest.setSystemTime(new Date(2026, 9, 21, 12));
  const { result } = renderHook(() => useTimer());

  expect(result.current.todayStats).toEqual({ sessions: 0, minutes: 0 });

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  act(() => {
    result.current.resetTimer();
  });
  expect(result.current.todayStats).toEqual({ sessions: 0, minutes: 0 });

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(25 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(5 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });

  act(() => {
    result.current.saveSettings({ focus: 30, shortBreak: 5, longBreak: 15 });
  });
  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(30 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 2, minutes: 55 });

  act(() => {
    result.current.changeMode("focus");
  });
  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  expect(result.current.remainingSeconds).toBe(1799);

  act(() => {
    result.current.resetTimer();
  });
  expect(result.current.remainingSeconds).toBe(1800);
  expect(result.current.status).toBe("ready");
  expect(result.current.todayStats).toEqual({ sessions: 2, minutes: 55 });
});

test("Наступление нового дня обнуляет дневную статистику без запуска интервала", () => {
  jest.setSystemTime(new Date(2026, 9, 21, 23, 30));
  const { result } = renderHook(() => useTimer());

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(25 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });

  act(() => {
    jest.advanceTimersByTime(5 * 60 * 1000);
  });
  expect(result.current.mode).toBe("shortBreak");
  expect(result.current.remainingSeconds).toBe(300);
  expect(result.current.todayStats).toEqual({ sessions: 0, minutes: 0 });

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(5 * 60 * 1000);
  });
  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(25 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });
  expect(result.current.completedInCycle).toBe(2);
});

test("Новый день не добавляет завершённый фокус к вчерашним сессиям", () => {
  jest.setSystemTime(new Date(2026, 9, 21, 12));
  const { result } = renderHook(() => useTimer());

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(25 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });

  act(() => {
    result.current.changeMode("focus");
  });
  jest.setSystemTime(new Date(2026, 9, 22, 12));

  act(() => {
    result.current.toggleTimer();
  });
  act(() => {
    jest.advanceTimersByTime(25 * 60 * 1000);
  });
  expect(result.current.todayStats).toEqual({ sessions: 1, minutes: 25 });
});

test("Восстанавливает сохранённую длительность после повторного открытия", () => {
  const first = renderHook(() => useTimer());

  act(() => {
    first.result.current.saveSettings({
      focus: 30,
      shortBreak: 5,
      longBreak: 15,
    });
  });

  first.unmount();

  const reopened = renderHook(() => useTimer());
  expect(reopened.result.current.remainingSeconds).toBe(1800);
});
