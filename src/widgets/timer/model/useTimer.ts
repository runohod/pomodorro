import { useState, useRef, useEffect, useCallback } from "react";
import { defaultSettings, type TimerSettings } from "./settings";

export type TimerMode = "focus" | "shortBreak" | "longBreak";
export type TimerStatus = "ready" | "running" | "paused";

export const useTimer = () => {
  const deadlineRef = useRef<number | null>(null);
  const [settings, setSettings] = useState<TimerSettings>(defaultSettings);
  const [mode, setMode] = useState<TimerMode>("focus");
  const durationSeconds = settings[mode] * 60;
  const [status, setStatus] = useState<TimerStatus>("ready");
  const [remainingSeconds, setRemainingSeconds] = useState(settings.focus * 60);
  const [completedInCycle, setCompletedInCycle] = useState(0);

  function saveSettings (newSettings: TimerSettings) {
    deadlineRef.current = null;
    setStatus("ready");
    setSettings(newSettings);
    setRemainingSeconds(newSettings[mode] * 60);
  };

  function toggleTimer () {
    if (status === "running") {
      if (deadlineRef.current !== null) {
        const remainingMilliseconds = deadlineRef.current - Date.now();
        const secondsLeft = Math.max(
          0,
          Math.ceil(remainingMilliseconds / 1000),
        );

        setRemainingSeconds(secondsLeft);
      }

      deadlineRef.current = null;
      setStatus("paused");
    } else {
      deadlineRef.current = Date.now() + remainingSeconds * 1000;
      setStatus("running");
    }
  }

  const changeMode = useCallback(
    (nextMode: TimerMode) => {
      setMode(nextMode);
      setRemainingSeconds(settings[nextMode] * 60);
      setStatus("ready");
      deadlineRef.current = null;
    },
    [settings],
  );

  function resetTimer() {
    deadlineRef.current = null;
    setRemainingSeconds(durationSeconds);
    setStatus("ready");
  }

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const intervalId = setInterval(() => {
      if (deadlineRef.current !== null) {
        const remainingMilliseconds = deadlineRef.current - Date.now();
        const secondsLeft = Math.max(
          0,
          Math.ceil(remainingMilliseconds / 1000),
        );

        setRemainingSeconds(secondsLeft);
        if (secondsLeft === 0) {
          deadlineRef.current = null;
          setStatus("ready");
          if (mode === "focus") {
            const nextCompleted = completedInCycle + 1;
            setCompletedInCycle(nextCompleted);
            if (nextCompleted % 4 === 0) {
              changeMode("longBreak");
            } else {
              changeMode("shortBreak");
            }
          }
          if (mode === "shortBreak" || mode === "longBreak") {
            if (mode === "longBreak") {
              setCompletedInCycle(0);
            }
            changeMode("focus");
          }
        }
      }
    }, 250);

    return () => clearInterval(intervalId);
  }, [status, mode, completedInCycle, changeMode]);

  return {
    mode,
    changeMode,
    durationSeconds,
    status,
    setStatus,
    toggleTimer,
    resetTimer,
    remainingSeconds,
    setRemainingSeconds,
    deadlineRef,
    completedInCycle,
    setCompletedInCycle,
    settings,
    setSettings,
    saveSettings,
  };
};
