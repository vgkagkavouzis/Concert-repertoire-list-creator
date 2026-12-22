import type { ReactNode } from 'react';
import Styles from './TableContainer.module.css';


export function TableContainer ({header, content}: {header: ReactNode, content: ReactNode}) {


    return (
        <div className={Styles['table-container']}>
            {header}
            {content}
        </div>
    )
}