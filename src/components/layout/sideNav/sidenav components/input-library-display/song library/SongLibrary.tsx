import type { Song, CurrentPlaylistProps } from "../../../../../../types/types"
import Styles from './songLibrary.module.css'
import type { ReactNode } from "react"


function LibraryRow ({
        song, 
        addToCurrentPlaylist, 
        deleteFromLibrary, isIncludedInPlaylist
    }: {
        song: Song, 
        addToCurrentPlaylist: (song: Song) => void, 
        deleteFromLibrary: (song: Song) => void, 
        isIncludedInPlaylist: boolean
    }) {
        
    function handleDelete () {
        const message = 'This song is already in a playlist, delete it anyway?';
        if (isIncludedInPlaylist) {
            if (window.confirm(message)) {
                deleteFromLibrary(song);
            }
        } else {
            deleteFromLibrary(song);
        }
    }

    return(
        <tr>
            <td>{song.title}</td>
            <td>{song.keySignature}
                <div className={Styles['buttons-div']}>
                    <button onClick={() => addToCurrentPlaylist(song)} 
                            disabled={isIncludedInPlaylist}
                            aria-label={!isIncludedInPlaylist ? `Add ${song.title} to playlist` : `${song.title} is already in the playlist`}>
                        <img src={!isIncludedInPlaylist ? "images/add.svg" : "images/check-solid.svg"} 
                            alt='' />
                    </button>
                    <button onClick={handleDelete}
                            aria-label={`Delete ${song.title} from library`}>
                        <img src="images/delete.svg" alt="" />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export function SongLibrary ({
        playlist, 
        library, 
        addToCurrentPlaylist,
        deleteFromLibrary
    }: {
        playlist: CurrentPlaylistProps,
        library: Song[],
        addToCurrentPlaylist: (song: Song) => void, 
        deleteFromLibrary: (song: Song) => void
    }) {
    
    let mainTable: ReactNode;
    
    if(library.length === 0) {
        mainTable = <tr> 
                        <td colSpan={2}>No songs added yet</td> 
                    </tr>
    } else {
        mainTable =
        library.map(item => 

            <LibraryRow key={item.id} 
                isIncludedInPlaylist={playlist.songsIds.some(id => id === item.id)}
                song={item} 
                addToCurrentPlaylist={addToCurrentPlaylist} 
                deleteFromLibrary={deleteFromLibrary}/>
        )
    } 

    return(
        <div className={Styles['table-container']}>
            <div className={Styles['table-title']}>
                <h3>Song Library</h3>
            </div>
            <div className={Styles['table-and-button-container']}>
                <table>
                    <thead>
                        <tr>
                            <td>Song Name</td>
                            <td>Key Signature</td>
                        </tr>
                    </thead>
                    <tbody>
                        {mainTable}
                    </tbody>
                </table>
                <div className={Styles['buttons-visual-container']}></div>
            </div>
        </div>
    )
}