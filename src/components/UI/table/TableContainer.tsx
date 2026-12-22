import type { ReactNode } from 'react';
import Styles from './TableContainer.module.css';


export function TableContainer ({header, content, className}: {header: ReactNode, content: ReactNode, className?: string}) {


    return (
        <div className={`${Styles['table-container']} ${className ?? ''}`}>
            {header}
            {content}
        </div>
    )
}