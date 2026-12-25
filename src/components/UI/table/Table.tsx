import type { ReactNode } from "react";
import type { Column } from "../../../types/types";
import Styles from './table.module.css'


export type TableProps = {
    children: ReactNode;
    columns: Column[];
}

export function Table ({children, columns}: TableProps) {

    
    return (
        <table className={Styles['table-rules']}>
            <colgroup>
                {columns.map((col) => {return <col key={col.name} style={{width: `${col.width ?? ''}`}}/>})}
            </colgroup>
            <thead>
                <tr>
                    {columns.map(col => 
                        <th key={col.name} scope="col">{col.name}</th>)}
                </tr>
            </thead>
            <tbody>
                {children}
            </tbody>
        </table>
    )
}