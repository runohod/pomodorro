import { TimerControls } from "./TimerControls";
import preview  from '../../../../.storybook/preview';
import { fn } from "storybook/test";

const meta = preview.meta({
  title: 'Widgets/TimerControls',
  component: TimerControls,
});

export const Ready = meta.story({
  args: {
    status: "ready",
    onToggle: fn(),
    onReset: fn(),
  },
});

export const Running = meta.story({
  args: {
    status: "running",
    onToggle: fn(),
    onReset: fn(),
  },
});

export const Paused = meta.story({
  args: {
    status: "paused",
    onToggle: fn(),
    onReset: fn(),
  },
});
