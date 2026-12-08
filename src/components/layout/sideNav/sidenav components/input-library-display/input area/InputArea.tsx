import { useState, type SubmitEvent } from "react";
import { type InputIdentifier, type InputProps, type FormValues, type MessageData, type Song,} from "../../../../../../types/types";
import Styles from './inputArea.module.css';

const emptyForm: FormValues = {title: '', keySignature: ''};

export const InputMessagesToUser = {
    inputIsempty: {
        text: 'Input something', 
        specialClass: 'error'
    },
    emptyMessage: {
        text: '', 
        specialClass: ''
    }
} satisfies Record<string, MessageData>;

export function Input ({id, labelText, changeFunction, value, type = 'text', message, ...props}: InputProps) {
    return(
        <div className={Styles['parent-label-input-container']}>
            <label htmlFor={id}>{labelText}</label>
            <input id={id} 
                   value={value} 
                   type={type} 
                   onChange={changeFunction} 
                   className={Styles[message.specialClass]}
                   {...props}/>
            <InputMessageArea msg={message}/>
        </div>
    )
    
}

export function InputMessageArea ({msg}: {msg: MessageData}) {
    if (msg.text === '') {
        return  null;
    } 
    return (
        <div className={Styles['message']}>
            <p className={Styles[msg.specialClass]}>{msg.text}</p>
        </div>
    );
}

export function InputArea ({onAddSong}: {onAddSong: (song: Song) => void}) {

const [mainInput, setMainInput] = useState<FormValues>(emptyForm);
const [message, setMessage] = useState<{title: MessageData, keySignature: MessageData}>({title: InputMessagesToUser.emptyMessage, keySignature: InputMessagesToUser.emptyMessage})
    
    function handleChange (inputIdentifier: InputIdentifier, newValue: string) {
        
        if (newValue.trim() !== '') {
            setMessage(prev=>  {return {...prev, [inputIdentifier]: InputMessagesToUser.emptyMessage}})
        } 
        setMainInput (prev => {
            return {
                ...prev,
                [inputIdentifier]: newValue
            }
        })
    }

    function isOkForInput (input: FormValues): boolean {
        let isOk = true;
        (Object.keys(input) as InputIdentifier[]).forEach(prop => {
            if (input[prop].trim() === '') {
                setMessage(prev => ({
                    ...prev, [prop]: InputMessagesToUser.inputIsempty
                }))
                isOk = false;
            } else {
                setMessage(prev => ({
                    ...prev, [prop]: InputMessagesToUser.emptyMessage
                })
                )
            }
        })
        return isOk;
    }

    function handleFormSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const isOk = isOkForInput(mainInput);
        if (isOk) {
            const id = crypto.randomUUID();
            const readyForInput = {...mainInput, id: id}
            onAddSong(readyForInput);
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


