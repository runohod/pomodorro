import type { TimerMode, TimerStatus } from "../model/useTimer";

export type TimerPanelProps = {
    mode: TimerMode;
    remainingSeconds: number;
    status: TimerStatus;
    changeMode: (mode: TimerMode) => void;
    toggleTimer: () => void;
    resetTimer: () => void;
}