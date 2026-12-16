import { type SongsState, type SongsAction } from "../types/types"

export const songsInitialState: SongsState = {
    library: [],
    currentPlaylist: {
        name: 'My playlist',
        songsIds: []
    },
    savedPlaylists: []
}

export function songsReducer (state: SongsState, action: SongsAction): SongsState {
    switch(action.type) {
        case 'addSong':
            return {
                ...state,
                library: [...state.library, action.payload],
            }
        case 'addToCurrentPlaylist': {
            const isAlreadyIn = state.currentPlaylist.songsIds.some(id => id === action.payload.id);
            if (isAlreadyIn) {
                return state;
            }
            return {
                ...state,
                currentPlaylist: {...state.currentPlaylist, songsIds: [...state.currentPlaylist.songsIds, action.payload.id]}
            }
        }
        case 'addNameToCurrentPlaylist':
            return {
                ...state, currentPlaylist: {...state.currentPlaylist, name: action.payload, }
            }
        case 'removeFromPlaylist':
            return {
                ...state,
                currentPlaylist: {...state.currentPlaylist, songsIds: state.currentPlaylist.songsIds.filter(id => id !== action.payload)}
            }
        case 'deleteFromLibrary':
            return {
                ...state,
                library: state.library.filter(song => song.id !== action.payload.id),
                currentPlaylist: {...state.currentPlaylist, songsIds: state.currentPlaylist.songsIds.filter(id => id !== action.payload.id)}
            }
        case 'addToSavedPlaylists':
            {   let formattedName: string;
                const isAlreadyIn = state.savedPlaylists.some(list => list.name === action.payload.name.trim());
                if (isAlreadyIn) {
                    let i = 1;
                    formattedName = action.payload.name + ` (${i})`;
                    while (state.savedPlaylists.some(list => list.name === formattedName)) {
                        i++;
                        formattedName = action.payload.name + ` (${i})`;
                    }
                } else {
                    formattedName = action.payload.name
                }

            return {
                ...state, savedPlaylists: [...state.savedPlaylists, {id: action.payload.id, name: formattedName, songsIds: action.payload.songsIds}]
            }}   
        default:
            return state;
}}