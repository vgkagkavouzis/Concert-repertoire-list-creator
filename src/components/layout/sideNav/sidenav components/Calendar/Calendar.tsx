import Styles from './Calendar.module.css'
import {time, month, weekDays, formattedMonthArray } from './timeCalculations';
import { useState } from 'react';


export function Calendar() {

    const [currentMonth, setCurrentMonth] = useState<(number | null)[]>([])

        const monthRawFormat = month(time.daysInMonth);
        const formattedMonth = formattedMonthArray(monthRawFormat);
        setCurrentMonth(formattedMonth);
    

    return (
        <section className={Styles['calendar-container']}>
            <h1>Calendar</h1>
            <div className={Styles['month-buttons']}>
                <div className={Styles['current-month-year']}></div>
                <div>
                    <button>
                        <img src="images/chevron-left-solid.svg" alt="previous month" />
                    </button>
                </div>
                <div>
                    <button>
                        <img src="images/chevron-left-solid.svg" alt="next month" />
                    </button>
                </div>
            </div>
            <div className={Styles['week-days']}>
                {weekDays.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className={Styles['month-days']}>
                {currentMonth.map((n, i) => <div key={i}>{n}</div>)}
            </div>
        </section>
    )
}