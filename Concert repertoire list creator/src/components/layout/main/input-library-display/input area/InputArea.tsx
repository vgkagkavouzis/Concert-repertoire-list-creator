import { useState, type SubmitEvent } from "react";
import { type InputIdentifier, type InputProps, type FormValues, type MessageData } from "../../../../../types/types";
import Styles from './inputArea.module.css'

const emptyForm = {title: '', keySignature: ''};
export const InputMessagesToUser = {
    inputIsempty: {text: 'You must write something', specialClass: 'error'}
} satisfies Record<string, MessageData>;
const emptyMessageToDisplay: MessageData = {text: '', specialClass: ''}

export function Input ({id, labelText, changeFunction, value, type = 'text', message, ...props}: InputProps) {

    return(
        <div className={Styles['parent-label-input-container']}>
            <label htmlFor={id}>{labelText}</label>
            <input id={id} 
                   value={value} 
                   type={type} 
                   onChange={changeFunction} 
                   {...props}/>
            <InputMessageArea msg={message}/>
        </div>
    )
    
}

export function InputMessageArea ({msg}: {msg: MessageData}) {
    if (msg !== emptyMessageToDisplay) {
        return  <div className={Styles['message']}>
                    <p className={msg.specialClass} >{msg.text}</p>
                </div>
    } else { 
        return '';
    }
}

export function InputArea ({onAddSong}: {onAddSong: (song: FormValues) => void}) {

const [mainInput, setMainInput] = useState<FormValues>(emptyForm);
const [message, setMessage] = useState<{title: MessageData, keySignature: MessageData}>({title: emptyMessageToDisplay, keySignature: emptyMessageToDisplay})
    function handleChange (inputIdentifier: InputIdentifier, newValue: string) {
        setMainInput (prev => {
            return {
                ...prev,
                [inputIdentifier]: newValue
            }
        })
    }

    function handleFormSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (mainInput.title.trim() === '') {
            setMessage(prev => {
                return {
                    ...prev, title: InputMessagesToUser.inputIsempty
                }
            }) 
        }   else if (mainInput.keySignature.trim() === '') {
            setMessage(prev => {
                return {
                    ...prev, keySignature: InputMessagesToUser.inputIsempty
                }
            })    
        }
        else {
            onAddSong(mainInput);
            setMainInput(emptyForm); 
        }
    }

    return (
        <div>
            <form onSubmit={handleFormSubmit} className={Styles['inputs-container-form']}>
                <Input  id='titleInput' 
                        labelText='Title' 
                        value={mainInput.title}
                        message={message.title}     
                        changeFunction={(e) => {handleChange ('title', e.target.value)}}/>
                <Input  id='keySignature' 
                        labelText='Key signature' 
                        value={mainInput.keySignature}  
                        message={message.keySignature}        
                        changeFunction={(e) => {handleChange ('keySignature', e.target.value);}}/>
                <button type='submit'>Add</button>
            </form>
        </div>
    )
}