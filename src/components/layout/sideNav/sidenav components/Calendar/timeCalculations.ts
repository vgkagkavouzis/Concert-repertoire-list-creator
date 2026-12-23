import type { timeState } from "../../../../../types/types";


export const time: timeState = {
    second: Temporal.Now.plainTimeISO().second,
    minute: Temporal.Now.plainTimeISO().minute, 
    hour: Temporal.Now.plainTimeISO().hour,
    day: Temporal.Now.plainDateISO().day,
    dayOfWeek: Temporal.Now.plainDateISO().dayOfWeek,
    month: Temporal.Now.plainDateISO().month,
    daysInMonth: Temporal.Now.plainDateISO().daysInMonth,
    year: Temporal.Now.plainDateISO().year,
    inLeapYear: Temporal.Now.plainDateISO().inLeapYear,
    yearMonth: Temporal.Now.plainDateISO().toPlainYearMonth().toString(),
    firstDayOfMonth: Temporal.Now.plainDateISO().with({ day: 1 }).dayOfWeek
}

export function month(days: number): number[] {
    const monthArray:number[] = Array.from({length: days}, (_, index) => index + 1)
    return monthArray;
}

export const currentMonth = month(time.daysInMonth);

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; 

export function formattedMonthArray () {
    const gap = time.firstDayOfMonth - 1;
    const newMonth = []
    for (let i = 1; i <= gap; i++) {
        newMonth.push(null);
    }
    return [...newMonth, ...currentMonth]
}
