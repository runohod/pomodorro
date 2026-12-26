import {TimerDial} from './TimerDial';
import preview  from '../../../../.storybook/preview';

const meta = preview.meta({
  title: 'Widgets/TimerDial',
  component: TimerDial,
});

export const Focus = meta.story({
  args: {
    mode: "focus",
    remainingSeconds: 1500,
  },
});

export const ShortBreak = meta.story({
  args: {
    mode: "shortBreak",
    remainingSeconds: 300,
  },
});

export const LongBreak = meta.story({
  args: {
    mode: "longBreak",
    remainingSeconds: 900,
  },
});