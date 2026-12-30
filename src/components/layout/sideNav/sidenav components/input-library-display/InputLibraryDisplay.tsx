import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import { CurrentPlaylist } from "./CurrentPlaylist/CurrentPlaylist"
import Styles from './InputLibraryDisplay.module.css'
import { useSongs } from "../../../../../store/songs/songsContext"


export function InputLibraryDisplay () {
    const {state, dispatch} = useSongs()

    return (
        <section className={Styles['container']}>
            <div>
                <InputArea onAddSong={(songForAdd) => dispatch({type: 'addSong', payload: songForAdd})}
                           library={state.library}/>
                <SongLibrary 
                    playlistIds={state.currentPlaylist.songsIds}
                    library={state.library} 
                    addToCurrentPlaylist={(song) => dispatch({type: 'addToCurrentPlaylist', payload: song})} 
                    deleteFromLibrary={(song) => dispatch({type: 'deleteFromLibrary', payload: song})}/>
            </div>
            <CurrentPlaylist 
                list={state.currentPlaylist} 
                removeSong={(songId) => dispatch({type: 'removeFromPlaylist', payload: songId})}
                lib={state.library}
                addPlaylistToSavedPlaylists={(list) => dispatch({type: 'addToSavedPlaylists', payload: list})}
                addName={(name) => dispatch({type: 'addNameToCurrentPlaylist', payload: name})}
                />
        </section>
    )
}