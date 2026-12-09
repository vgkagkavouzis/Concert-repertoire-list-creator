import { useReducer} from "react"
import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import { Playlist } from "./Playlist/Playlist"
import Styles from './InputLibraryDisplay.module.css'
import { songsInitialState, songsReducer } from "../../../../../store/songsReducer"


export function InputLibraryDisplay () {
    //useReducer TODO: When adding save to local storage, add three arguments, where the 3rd is a function that gets the initial state ONLY once in the beggining.
    const [state, dispatch] = useReducer(songsReducer, songsInitialState);

    return (
        <div className={Styles['container']}>
            <div>
                <InputArea onAddSong={(songForAdd) => dispatch({type: 'addSong', payload: songForAdd})}/>
                <SongLibrary 
                    library={state.library} 
                    addToPlaylist={(song) => dispatch({type: 'addToPlaylist', payload: song})} 
                    deleteFromLibrary={(song) => dispatch({type: 'deleteFromLibrary', payload: song})}/>
            </div>
            <Playlist 
                list={state.playlist} 
                removeSong={(songId) => dispatch({type: 'removeFromPlaylist', payload: songId})}
                lib={state.library}
                />
        </div>
    )
}