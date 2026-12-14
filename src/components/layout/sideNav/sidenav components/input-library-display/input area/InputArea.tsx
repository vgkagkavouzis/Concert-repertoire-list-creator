import { useState, type SubmitEvent } from "react";
import { type InputIdentifier, type InputProps, type FormValues, type MessageData, type Song,} from "../../../../../../types/types";
import Styles from './inputArea.module.css';
import { CtaButton } from "../../../../../UI/CtaButton";

const emptyForm: FormValues = {title: '', keySignature: ''};
const InputMessagesToUser = {
    duplicateSong: {
        text: 'This song already exists in this key',
        specialClass: 'duplicate'
    },
    inputIsempty: {
        text: 'Input something', 
        specialClass: 'error'
    },
    emptyMessage: {
        text: '', 
        specialClass: ''
    }
} satisfies Record<string, MessageData>;

const emptyMessages: {title: MessageData, keySignature: MessageData} = 
    {title: InputMessagesToUser.emptyMessage,
     keySignature: InputMessagesToUser.emptyMessage
}

function Input ({id, labelText, changeFunction, value, type = 'text', message, ...props}: InputProps) {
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

function InputMessageArea ({msg}: {msg: MessageData}) {
    if (msg.text === '') {
        return  null;
    } 
    return (
        <div className={Styles['message']}>
            <p className={Styles[msg.specialClass]}>{msg.text}</p>
        </div>
    );
}

export function InputArea ({onAddSong, library}: {onAddSong: (song: Song) => void, library: Song[]}) {

const [mainInput, setMainInput] = useState<FormValues>(emptyForm);
const [message, setMessage] = useState<{title: MessageData, keySignature: MessageData}>({title: InputMessagesToUser.emptyMessage, keySignature: InputMessagesToUser.emptyMessage})
    
    function isDuplicate (input: FormValues): boolean {
        return (
            library.some(song => 
                song.title.trim().toLowerCase() === input.title.trim().toLowerCase()
                && song.keySignature.trim().toLowerCase() === input.keySignature.trim().toLowerCase()
            )
        )
    }

    function handleChange (inputIdentifier: InputIdentifier, newValue: string) {
        const nextInput = {...mainInput, [inputIdentifier]:newValue}
        setMainInput (nextInput);

        if (newValue.trim() === '') {
            setMessage({...emptyMessages, [inputIdentifier]: InputMessagesToUser.inputIsempty})
        } else if (isDuplicate(nextInput)) {
            setMessage({title: InputMessagesToUser.duplicateSong, 
                keySignature: InputMessagesToUser.emptyMessage})
        } else {
            setMessage({title: InputMessagesToUser.emptyMessage, 
                keySignature: InputMessagesToUser.emptyMessage})
        }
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

        if (isDuplicate(input)) {
            isOk = false;
            setMessage({title: InputMessagesToUser.duplicateSong, 
                        keySignature: InputMessagesToUser.emptyMessage})
        }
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
                <CtaButton type='submit' className={Styles['add-input-btn']}>Add</CtaButton>
            </form>
        </div>
    )
}


