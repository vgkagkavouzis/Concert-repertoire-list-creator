import { type ChangeEvent } from "react";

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
    id?: string;
    title: string;
    keySignature: string;
}

export type ListFormat = {
    id: string;
    title: string;
    keySignature: string;
}

export type Song = FormValues;

export type MessageData = {text: string, specialClass: string};