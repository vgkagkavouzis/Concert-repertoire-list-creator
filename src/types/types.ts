import type { ReactNode} from "react";
import type { ComponentProps } from "react";

export type InputIdentifier = 'title' | 'keySignature' ;

export type InputProps = ComponentProps<'input'> & {
    id: string;
    labelText?: string;
    message?: MessageData;
    messageProps?: ComponentProps<'p'>;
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
    currentPlaylist: CurrentPlaylistProps;
    savedPlaylists: SavedPlaylist[];
}

export type CurrentPlaylistProps = {
    editingId: string |null;
    name: string;
    songsIds: string[];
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
    {type: 'addToCurrentPlaylist'; payload: Song} |
    {type: 'addNameToCurrentPlaylist'; payload: string} |
    {type: 'removeFromPlaylist'; payload: string} |
    {type: 'deleteFromLibrary'; payload: Song} |
    {type: 'addToSavedPlaylists'; payload: SavedPlaylist} |
    {type: 'editPlaylist'; payload: CurrentPlaylistProps} |
    {type: 'deletePlaylist'; payload: CurrentPlaylistProps}

export type SongContextValue = {
    state: SongsState;
    dispatch: React.ActionDispatch<[action: SongsAction]>;
}

export type SidenavContextValue = {
    sideNavCurrentChoice: string; 
    sideNavCurrentDisplay: (choice: string) => void;
}

//Table
export type Column = {
    name: string;
    width?: string;
}

//Playlists
export type SavedPlaylist = {
    id: string;
    name: string;
    songsIds: string[];    
}

//Calendar

export type timeState = {
    second: number;
    minute: number;
    hour: number;
    day: number;
    dayOfWeek: number;
    month: number;
    daysInMonth: number;
    year: number;
    inLeapYear: boolean;
    yearMonth: string;
    firstDayOfMonth: number;
}