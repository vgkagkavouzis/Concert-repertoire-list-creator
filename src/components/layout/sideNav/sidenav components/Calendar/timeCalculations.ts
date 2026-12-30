import type { timeState } from "../../../../../types/types";

const now = Temporal.Now.plainTimeISO();
const today = Temporal.Now.plainDateISO();

export const time: timeState = {
    second: now.second,
    minute: now.minute, 
    hour: now.hour,
    day: today.day,
    dayOfWeek: today.dayOfWeek,
    month: today.month,
    daysInMonth: today.daysInMonth,
    year: today.year,
    inLeapYear: today.inLeapYear,
    yearMonth: today.toPlainYearMonth().toString(),
    firstDayOfMonth: today.with({ day: 1 }).dayOfWeek
}

export function month(days: number): number[] {
    const monthArray:number[] = Array.from({length: days}, (_, index) => index + 1)
    return monthArray;
}

export const currentMonth = month(time.daysInMonth);

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; 

export function formattedMonthArray (month: number[]) {
    const gap = time.firstDayOfMonth - 1;
    const emptyCells = []
    for (let i = 1; i <= gap; i++) {
        emptyCells.push(null);
    }
    return [...emptyCells, ...month]
}
