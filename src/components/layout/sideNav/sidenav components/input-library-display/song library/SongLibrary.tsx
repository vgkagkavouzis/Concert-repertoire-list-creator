import {type Song } from "../../../../../../types/types"
import Styles from './songLibrary.module.css'
import type { ReactNode } from "react"


function LibraryRow ({song, addToPlaylist, deleteFromLibrary, isIncludedInPlaylist}: {
    song: Song, 
    addToPlaylist: (song: Song) => void, 
    deleteFromLibrary: (song: Song) => void, 
    isIncludedInPlaylist: boolean
}) {
    
    function handleDelete () {
        const message = 'This song is already in a playlist, delete it anyway?';           
            if (isIncludedInPlaylist) {
                if (window.confirm(message)) {
                    deleteFromLibrary(song);
                } else return;
            } else {
                deleteFromLibrary(song);
            }
    }

    return(
        <tr>
            <td>{song.title}</td>
            <td>{song.keySignature}
                <div className={Styles['buttons-div']}>
                    <button onClick={() => addToPlaylist(song)} 
                            disabled={isIncludedInPlaylist}>
                        <img src={!isIncludedInPlaylist ? "images/add.svg" : "images/check-solid.svg"} 
                             alt={!isIncludedInPlaylist ? "add button" : "checked button"} />
                    </button>
                    <button onClick={handleDelete}>
                        <img src="images/delete.svg" alt="delete button" />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export function SongLibrary (props: {
    playlist: string[],
    library: Song[],
    addToPlaylist: (song: Song) => void, 
    deleteFromLibrary: (song: Song) => void}) {
    
        let mainTable: ReactNode;
        
        if(props.library.length === 0) {
            mainTable = <tr> 
                            <td colSpan={2}>No songs added yet</td> 
                        </tr>
        } else {
            mainTable =
            props.library.map(item => 

                <LibraryRow key={item.id} 
                    isIncludedInPlaylist={props.playlist.some(id => id === item.id)}
                    song={item} 
                    addToPlaylist={props.addToPlaylist} 
                    deleteFromLibrary={props.deleteFromLibrary}/>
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