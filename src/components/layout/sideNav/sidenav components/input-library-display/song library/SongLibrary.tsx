import type { Song, CurrentPlaylistProps } from "../../../../../../types/types";
import Styles from './songLibrary.module.css';
import type { ReactNode } from "react";
import { LibraryRow } from "./LibraryRow";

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