import type { ReactNode } from 'react';
import Styles from './TableContainer.module.css';


export type TableContainerProps = {
    header: ReactNode;
    content: ReactNode;
    className?: string;
}

export function TableContainer ({header, content, className}: TableContainerProps) {
    return (
        <div className={`${Styles['table-container']} ${className ?? ''}`}>
            {header}
            {content}
        </div>
    )
}