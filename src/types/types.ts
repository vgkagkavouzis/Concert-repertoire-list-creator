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


export type MessageData = {text: string, specialClass: string};

export type SideNavOptions = [
    {Library: ReactNode},
    {Playlists: ReactNode}, 
    {Concerts: ReactNode},
    {Calendar: ReactNode}, 
    {Notes: ReactNode}, 
    {Account: ReactNode}
]

// STATE
export type SongsState = {
    library: Song[];
    currentPlaylist: string[];
    savedPlaylists: SavedPlaylist[];
}

export type FormValues = {
    title: string;
    keySignature: string;
}

export type Song = {
    id: string;
    title: string;
    keySignature: string;
}

export type SongsAction = 
    {type: 'addSong'; payload: Song} |
    {type: 'addToPlaylist'; payload: Song} |
    {type: 'removeFromPlaylist'; payload: string} |
    {type: 'deleteFromLibrary'; payload: Song} |
    {type: 'addToSavedPlaylists'; payload: SavedPlaylist}

export type SongContextValue = {
    state: SongsState;
    dispatch: React.ActionDispatch<[action: SongsAction]>;
}

//Playlists
export type SavedPlaylist = {
    id: string;
    name: string;
    songsIds: string[];    
}

