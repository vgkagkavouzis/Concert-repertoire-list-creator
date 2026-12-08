import { type ChangeEvent, type ReactNode} from "react";

export type InputIdentifier = 'title' | 'keySignature' ;

export type InputProps = {
    id: string;
    labelText: string;
    value: string;
    changeFunction: (e: ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    type?: string;
    message: MessageData;
}

export type FormValues = {
    title: string;
    keySignature: string;
}

export type Song = {
    id: string;
    songId?: string;
    title: string;
    keySignature: string;
}

export type MessageData = {text: string, specialClass: string};

export type SideNavOptions = [
    {Library: ReactNode},
    {Playlists: ReactNode}, 
    {Calendar: ReactNode}, 
    {Notes: ReactNode}, 
    {Account: ReactNode}
]
