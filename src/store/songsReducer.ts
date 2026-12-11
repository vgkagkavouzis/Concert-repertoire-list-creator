import { type SongsState, type SongsAction } from "../types/types"

export const songsInitialState: SongsState = {
    library: [],
    playlist: []
}

export function songsReducer (state: SongsState, action: SongsAction): SongsState {
    switch(action.type) {
        case 'addSong':
            return {
                ...state,
                library: [...state.library, action.payload],
            }
        case 'addToPlaylist': {
            const isAlreadyIn = state.playlist.some(id => id === action.payload.id);
            if (isAlreadyIn) {
                return state;
            }
            return {
                ...state,
                playlist: [...state.playlist, action.payload.id]
            }
        }
        case 'removeFromPlaylist':
            return {
                ...state,
                playlist: state.playlist.filter(id => id !== action.payload)
            }
        case 'deleteFromLibrary':
            return {
                ...state,
                library: state.library.filter(song => song.id !== action.payload.id),
                playlist: state.playlist.filter(id => id !== action.payload.id)
            }
        default:
            return state;
    }
}