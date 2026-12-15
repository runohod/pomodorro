import { test, expect } from "@jest/globals";
import { getTodayStats } from "./statistics";

test("Считает сегодняшние сессии и минуты", () => {
 const daily = { day: "2026-10-21", durationsMinutes: [25, 30] };
 const stats = getTodayStats(daily, "2026-10-21");
 expect(stats).toEqual({ sessions: 2, minutes: 55 });
});

test ("Не учитывает вчерашние сессии", () => {
 const daily = { day: "2026-10-20", durationsMinutes: [20, 25] };
 const stats = getTodayStats(daily, "2026-10-21");
 expect(stats).toEqual({ sessions: 0, minutes: 0 });
});