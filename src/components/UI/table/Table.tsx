import type { ReactNode } from "react";
import Styles from './table.module.css'

export function Table ({headings, children}: {headings: string[], children: ReactNode}) {

    return (
        <table className={Styles['table-rules']}>
            <thead>
                <tr>
                    {headings.map(heading => 
                        <th key={heading} scope="col">{heading}</th>)}
                </tr>
            </thead>
            <tbody>
                {children}
            </tbody>
        </table>
    )
}