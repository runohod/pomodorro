export type DailySessions = {
    day: string;
    durationsMinutes: number[];
}

export function getTodayStats(daily: DailySessions, today: string): { sessions: number; minutes: number } {
    if (daily.day !== today) {
        return { sessions: 0, minutes: 0 };
    }
    return {
        sessions: daily.durationsMinutes.length,
        minutes: daily.durationsMinutes.reduce((sum, duration) => sum + duration, 0)
    }};