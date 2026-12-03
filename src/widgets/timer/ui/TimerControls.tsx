import type { TimerStatus } from "../model/useTimer";

type TimerControlsProps = { status: TimerStatus, onToggle: () => void, onReset: () => void };

const statusLabels = {
  ready: "Старт",
  running: "Пауза",
  paused: "Продолжить",
};

export const TimerControls = ({ status, onToggle, onReset }: TimerControlsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <button
        type="button"
        className="rounded-full bg-timer-accent px-10 py-3 text-sm font-semibold text-panel hover:bg-timer-accent-hover"
        onClick={onToggle}
      >
        {statusLabels[status]}
      </button>
      <button
        type="button"
        className="rounded-full border border-panel-border bg-panel-raised px-5 py-3 text-sm hover:bg-panel-hover"
        onClick={onReset}
      >
        Сброс
      </button>
    </div>
  );
};
