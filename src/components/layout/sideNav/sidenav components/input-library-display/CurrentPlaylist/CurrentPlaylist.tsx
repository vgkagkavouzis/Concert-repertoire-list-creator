import {type Song } from '../../../../../../types/types';
import Styles from './CurrentPlaylist.module.css';
import type { ReactNode } from "react";
import { CtaButton } from '../../../../../UI/CtaButton';
import { type SavedPlaylist } from '../../../../../../types/types';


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

export function CurrentPlaylist ({list, removeSong, lib, addPlaylistToSavedPlaylists}: {
    list: string[], 
    removeSong: (song: string) => void,
    lib: Song[],
    addPlaylistToSavedPlaylists: (currentList: SavedPlaylist) => void }
    ) {

        const playlistNameDefault = 'My playlist'

        function formatCurrentList (list: string[]): SavedPlaylist {
            const id = crypto.randomUUID();
            return {
                id: id,
                name: playlistNameDefault,
                songsIds: [...list]
            }
        }

        let mainTable: ReactNode;
        if(list.length === 0) {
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
                <div className={Styles['table-header']}>
                    <div className={Styles['table-title']}>
                        <h3>My Playlist</h3>
                        <button>
                            <img src="images/pen-to-square-regular.svg" alt="edit title button" />
                        </button>
                    </div>
                    <CtaButton className={Styles['save-playlist-btn']}
                                onClick={() => addPlaylistToSavedPlaylists(formatCurrentList(list))}
                    >Save</CtaButton>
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