import type { MessageData } from "../../../types/types";

export const InputMessagesToUser = {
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
    },
    playlistTitleIsEmpty: {
        text: 'Write a title',
        specialClass: 'error'
    }
} satisfies Record<string, MessageData>;

export const emptyMessages: {title: MessageData, keySignature: MessageData} = 
    {title: InputMessagesToUser.emptyMessage,
     keySignature: InputMessagesToUser.emptyMessage
}
