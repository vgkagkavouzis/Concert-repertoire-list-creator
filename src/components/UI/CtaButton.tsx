import Styles from './CtaButton.module.css'
import { type ComponentProps } from 'react'


export function CtaButton ({className, ...props}: ComponentProps<'button'>)  {
    return (
        <button className={`${Styles['cta-btn']} ${className ?? ''}`} {...props}></button>
    )
}