import type { MessageData } from "../../../types/types";
import Styles from './InputMessageArea.module.css';
import type { ComponentProps } from "react";


export function InputMessageArea ({msg, ...props}: {msg?: MessageData} & ComponentProps<'p'>) {
    //Message could be 
    // - undefined -> false, 
    // - msg.text='' -> false.
    //In order to make the condition truthy, put !msg?.txt
    if (!msg?.text) {
        return  null;
    } 
    return (
        <div className={Styles['message']}>
            <p className={Styles[msg.specialClass]} {...props}>{msg.text}</p>
        </div>
    );
}