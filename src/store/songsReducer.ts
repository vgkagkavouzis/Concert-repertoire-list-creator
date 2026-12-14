import { type SongsState, type SongsAction } from "../types/types"

export const songsInitialState: SongsState = {
    library: [],
    currentPlaylist: [],
    savedPlaylists: []
}

export function songsReducer (state: SongsState, action: SongsAction): SongsState {
    switch(action.type) {
        case 'addSong':
            return {
                ...state,
                library: [...state.library, action.payload],
            }
        case 'addToPlaylist': {
            const isAlreadyIn = state.currentPlaylist.some(id => id === action.payload.id);
            if (isAlreadyIn) {
                return state;
            }
            return {
                ...state,
                currentPlaylist: [...state.currentPlaylist, action.payload.id]
            }
        }
        case 'removeFromPlaylist':
            return {
                ...state,
                currentPlaylist: state.currentPlaylist.filter(id => id !== action.payload)
            }
        case 'deleteFromLibrary':
            return {
                ...state,
                library: state.library.filter(song => song.id !== action.payload.id),
                currentPlaylist: state.currentPlaylist.filter(id => id !== action.payload.id)
            }
        case 'addToSavedPlaylists':
            return{
                ...state, savedPlaylists: [...state.savedPlaylists, {id: action.payload.id, name: action.payload.name, songsIds: action.payload.songsIds}]
            }
        default:
            return state;
    }
}