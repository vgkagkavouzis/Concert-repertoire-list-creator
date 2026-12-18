import type { InputProps } from "../../../types/types";
import { InputMessageArea } from "../messages/InputMessageArea"
import Styles from './input.module.css';

export function Input ({id, labelText, message, value, type = 'text', messageProps, ...props}: InputProps) {

    return(
        <div className={Styles['parent-label-input-container']}>
            <label htmlFor={id}>{labelText}</label>
            <input id={id} 
                   value={value} 
                   type={type} 
                   className={Styles[message?.specialClass ?? '']}
                   {...props}/>
            <InputMessageArea msg={message} {...messageProps}/>
        </div>
    )
    
}