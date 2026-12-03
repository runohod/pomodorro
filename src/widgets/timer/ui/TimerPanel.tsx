import { TimerDial } from "./TimerDial";
import { TimerControls } from "./TimerControls";
import { TimerModeSwitch } from "./TimerModeSwitch";
import type { TimerPanelProps } from "./TimerPanelTypes";

export const TimerPanel = ({
  mode,
  changeMode,
  remainingSeconds,
  status,
  toggleTimer,
  resetTimer,
}: TimerPanelProps) => {
  return (
    <section className="min-w-0 rounded-3xl bg-panel p-4 text-on-panel shadow-lg sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-mono text-xs uppercase tracking-widest">Таймер</h2>
        <span className="rounded-full border border-panel-border bg-panel-raised px-3 py-1 font-mono text-xs uppercase">
          Готов
        </span>
      </div>

      <TimerModeSwitch mode={mode} onModeChange={changeMode} />

      <TimerDial mode={mode} remainingSeconds={remainingSeconds} />

      <TimerControls
        status={status}
        onToggle={toggleTimer}
        onReset={resetTimer}
      />
    </section>
  );
};
