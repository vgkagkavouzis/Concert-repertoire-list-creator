import Styles from './Calendar.module.css'
import {weekDays, formattedMonthArray } from './timeCalculations';



export function Calendar() {

    return (
        <section className={Styles['calendar-container']}>
            <div className={Styles['week-days']}>
                {weekDays.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className={Styles['month-days']}>
                {formattedMonthArray().map((n, i) => <div key={i}>{n}</div>)}
            </div>
        </section>
    )
}