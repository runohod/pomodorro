import { test, expect, jest, beforeEach, afterEach } from "@jest/globals";
import { render, screen, act } from "@testing-library/react";
import { useTimer } from "../model/useTimer";
import { TimerPanel } from "./TimerPanel";
import "@testing-library/jest-dom/jest-globals";

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
});

const TimerForTest = () => {
  const timer = useTimer();
  return <TimerPanel {...timer} />;
};

test("Запускает таймер, ставит на паузу и продолжает отсчёт", () => {
  const timer = render(<TimerForTest />);
  act(() => {
    timer.getByRole("button", { name: "Старт" }).click();
  });

  act(() => {
    jest.advanceTimersByTime(1000);
  });

  expect(screen.getByText("24:59")).toBeInTheDocument();

  act(() => {
    timer.getByRole("button", { name: "Пауза" }).click();
  });

  act(() => {
    jest.advanceTimersByTime(1000);
  });

  expect(screen.getByText("24:59")).toBeInTheDocument();

  act(() => {
    timer.getByRole("button", { name: "Продолжить" }).click();
  });

  act(() => {
    jest.advanceTimersByTime(1000);
  });

  expect(screen.getByText("24:58")).toBeInTheDocument();
});
