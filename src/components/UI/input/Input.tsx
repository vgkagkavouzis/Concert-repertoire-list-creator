import type { ComponentProps } from "react";
import type { MessageData } from "../../../types/types";
import { InputMessageArea } from "../messages/InputMessageArea"
import Styles from './input.module.css';


export type InputProps =  {
    id: string;
    labelText?: string;
    message?: MessageData;
    messageProps?: ComponentProps<'p'>;
} & ComponentProps<'input'>


export function Input (props: InputProps) {
    const { id, labelText, message, messageProps, type = 'text', ...rest} = props;
    return(
        <div className={Styles['parent-label-input-container']}>
            <label htmlFor={id}>{labelText}</label>
            <input id={id} 
                   className={Styles[message?.specialClass ?? '']}
                   {...rest}/>
            <InputMessageArea msg={message} {...messageProps}/>
        </div>
    )
    
}