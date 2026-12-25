import { useState, type SubmitEvent } from "react";
import type { InputIdentifier, FormValues, MessageData, Song,} from "../../../../../../types/types";
import Styles from './inputArea.module.css';
import { CtaButton } from "../../../../../UI/buttons/CtaButton";
import { emptyMessages, InputMessagesToUser } from "../../../../../UI/messages/messages";
import { Input } from "../../../../../UI/input/Input";


const emptyForm: FormValues = {title: '', keySignature: ''};



export type InputAreaProps = {
    onAddSong: (song: Song) => void; 
    library: Song[];
}

export function InputArea ({onAddSong, library}: InputAreaProps) {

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
                        onChange={(e) => {handleChange ('title', e.target.value)}}/>
                <Input  id='keySignature' 
                        labelText='Key signature' 
                        value={mainInput.keySignature}  
                        message={message.keySignature}        
                        onChange={(e) => {handleChange ('keySignature', e.target.value);}}/>
                <CtaButton type='submit' className={Styles['add-input-btn']}>Add</CtaButton>
            </form>
        </div>
    )
}


