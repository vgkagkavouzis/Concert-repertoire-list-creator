import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import { Playlist } from "./Playlist/Playlist"
import Styles from './InputLibraryDisplay.module.css'
import { useSongs } from "../../../../../store/songsContext"


export function InputLibraryDisplay () {
    const {state, dispatch} = useSongs()

    return (
        <div className={Styles['container']}>
            <div>
                <InputArea onAddSong={(songForAdd) => dispatch({type: 'addSong', payload: songForAdd})}
                           library={state.library}/>
                <SongLibrary 
                    playlist={state.playlist}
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