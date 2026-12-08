import {type Song } from '../../../../../../types/types';
import Styles from './playlist.module.css';
import type { ReactNode } from "react";


function List ({songId, removeSong, library}: {songId: string, removeSong: (song: string) => void, library: Song[]}){
    const currentSong = library.find(song => song.id === songId);

    if (!currentSong) {
        return null;
    }

    return(
        <tr>
            <td>{currentSong.title}</td>
            <td>{currentSong.keySignature}
               <div className={Styles['buttons-div']}>
                    <button onClick={() => removeSong(currentSong.id)}>
                        <img src="images/delete.svg" alt="delete button" />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export function Playlist ({list, playlistIsEmpty, removeSong, lib}: {
    list: string[], 
    playlistIsEmpty: boolean,
    removeSong: (song: string) => void,
    lib: Song[]}
    ) {

        let mainTable: ReactNode;
        if(playlistIsEmpty) {
            mainTable = <tr> 
                            <td colSpan={2}>No songs added yet</td> 
                        </tr>
        } else {
            mainTable = 
                list.map(songId=> <List 
                                    key={songId} 
                                    songId={songId} 
                                    removeSong={removeSong}
                                    library={lib}
                />)

        }

        return (
            <div className={Styles['table-container']}>
                <div className={Styles['table-title']}>
                    <h3>My Playlist</h3>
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