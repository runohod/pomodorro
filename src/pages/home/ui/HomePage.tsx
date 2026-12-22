import { settingsIcon } from "../../../../public";
import { TimerPanel, useTimer } from "@/widgets/timer";
import { useState } from "react";
import { Dialog, DialogTitle } from "@/shared/ui/dialog";
import { TimerSettingsForm } from "@/widgets/timer";
import { DialogDescription } from "@/shared/ui/dialog";

export const HomePage = () => {
  const {
    mode,
    changeMode,
    remainingSeconds,
    status,
    toggleTimer,
    resetTimer,
    settings,
    saveSettings,
    todayStats,
  } = useTimer();

const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <section className="">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/public/svg/favicon.svg" width={45} height={45} alt="" />

            <div>
              <div className="text-xl font-bold leading-tight">Фокус</div>
              <div className="text-xs text-caption">Помодоро-таймер</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="flex gap-3 rounded-full border border-surface-border bg-surface px-4 py-2 text-sm font-medium hover:bg-surface-hover"
          >
            <img src={settingsIcon} width={18} height={18} alt="" />
            Настройки
          </button>
        </header>

        <div className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Время для фокуса
          </h1>
          <div className="mt-1 text-sm text-caption">
            Выбери режим и запусти таймер.
          </div>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-[1.9fr_1fr]">
        <TimerPanel
          mode={mode}
          changeMode={changeMode}
          remainingSeconds={remainingSeconds}
          status={status}
          toggleTimer={toggleTimer}
          resetTimer={resetTimer}
        />

        <div className="flex min-w-0 flex-col gap-4 text-panel">
          <section className="rounded-3xl border border-card-border bg-card p-5">
            <h2 className="text-xl font-bold">Сегодня</h2>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-card-muted p-3">
                <p className="text-xs text-timer-muted">Сессии</p>
                <p className="mt-2 font-mono text-3xl font-semibold">
                  {todayStats.sessions}
                </p>
              </div>

              <div className="rounded-xl bg-card-muted p-3">
                <p className="text-xs text-timer-muted">В фокусе</p>
                <p className="mt-2 font-mono text-3xl font-semibold">
                  {todayStats.minutes}<span className="ml-1 font-sans text-xs font-normal">мин</span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-timer-muted">
              Учитываются завершённые сессии.
            </p>
          </section>

          <section className="rounded-3xl border border-card-border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Цикл</h2>
              <span className="rounded-full bg-card-muted px-2.5 py-1 font-mono text-xs">
                0 / 4
              </span>
            </div>

            <ol
              aria-label="Сессии текущего цикла"
              className="mt-3 grid grid-cols-4 gap-2"
            >
              {[1, 2, 3, 4].map((session) => (
                <li
                  key={session}
                  className="rounded-lg bg-card-muted py-1.5 text-center font-mono text-xs text-timer-muted"
                >
                  {session}
                </li>
              ))}
            </ol>

            <p className="mt-4 text-xs text-timer-muted">
              После четвёртой сессии — длинный перерыв.
            </p>

            <div className="mt-4 flex items-center gap-2 border-t border-card-border pt-4">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-mint"
              >
                ›
              </span>
              <div>
                <p className="text-xs text-timer-muted">Следом</p>
                <p className="text-sm font-semibold">Короткий перерыв</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Dialog className="rounded-3xl p-6 sm:max-w-md" isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogTitle className="text-xl font-bold">Настройки таймера</DialogTitle>
        <DialogDescription className="text-timer-muted">Длительность интервалов в минутах</DialogDescription>
        <TimerSettingsForm settings={settings} onSave={saveSettings} onCancel={() => setIsSettingsOpen(false)} />
      </Dialog>
    </main>
  );
};
