import { z } from "zod";

export type TimerSettings = z.infer<typeof settingsSchema>;

export const defaultSettings: TimerSettings = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
};

export const settingsSchema = z.object({
  focus: z.int().min(1).max(99),
  shortBreak: z.int().min(1).max(99),
  longBreak: z.int().min(1).max(99),
});
  