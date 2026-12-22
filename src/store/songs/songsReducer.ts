import type { SongsState, SongsAction } from "../../types/types";

export const songsInitialState: SongsState = {
    library: [],
    currentPlaylist: {
        editingId: null,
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
            {   
                const idExists = state.savedPlaylists.some(list => list.id === action.payload.id)
                
                if (idExists) {
                    const stateWithIdRemoved = {
                        ...state, savedPlaylists: state.savedPlaylists.filter(list => 
                            list.id !== action.payload.id)
                    }
                    return {
                        ...stateWithIdRemoved, 
                        currentPlaylist: songsInitialState.currentPlaylist,
                        savedPlaylists: [...stateWithIdRemoved.savedPlaylists, 
                            {id: action.payload.id, 
                             name: action.payload.name,
                             songsIds: action.payload.songsIds
                            }]
                    }
                } else {

                    const trimmedCurrentName = action.payload.name.trim();
                    let formattedName: string;
                    const NameExists = state.savedPlaylists.some(list => list.name === trimmedCurrentName);
                    if (NameExists) {
                        let i = 1;
                        formattedName = trimmedCurrentName + ` (${i})`;
                        while (state.savedPlaylists.some(list => list.name === formattedName)) {
                            i++;
                            formattedName = trimmedCurrentName + ` (${i})`;
                        }
                    } else {
                        formattedName = trimmedCurrentName;
                    }
                    
                    return {
                        ...state, 
                        currentPlaylist: songsInitialState.currentPlaylist,
                        savedPlaylists: [...state.savedPlaylists, {id: action.payload.id, name: formattedName, songsIds: action.payload.songsIds}]
                    }}   
            }
        
        //PLAYLISTS area

        case 'editPlaylist':
            return  {...state,
                currentPlaylist: {
                    editingId: action.payload.editingId,
                    name: action.payload.name,
                    songsIds: action.payload.songsIds
                }
            }
        case 'deletePlaylist':
            {
                return {...state,
                    savedPlaylists: state.savedPlaylists.filter(list => list.id !== action.payload.editingId)
                }
            }
        default:
            return state;
}}