import type { Song, CurrentPlaylistProps } from '../../../../../../types/types';
import Styles from './CurrentPlaylist.module.css';
import { type ReactNode} from "react";
import { CtaButton } from '../../../../../UI/CtaButton';
import { type SavedPlaylist } from '../../../../../../types/types';


function CurrentPlaylistItem ({
    songId, 
    removeSong, 
    library,
}: {songId: string, 
    removeSong: (song: string) => void, 
    library: Song[],
}){
    const currentSong = library.find(song => song.id === songId);

    if (!currentSong) {
        return null;
    }

    return(
        <tr>
            <td>{currentSong.title}</td>
            <td>{currentSong.keySignature}
               <div className={Styles['buttons-div']}>
                    <button onClick={() => removeSong(currentSong.id)}
                            aria-label={`Remove ${currentSong.title} from playlist`}>
                        <img src="images/delete.svg" alt="" />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export function CurrentPlaylist ({
        list, 
        removeSong, 
        lib, 
        addPlaylistToSavedPlaylists,
        addName
    }: {
        list: CurrentPlaylistProps, 
        removeSong: (song: string) => void,
        lib: Song[],
        addPlaylistToSavedPlaylists: (currentList: SavedPlaylist) => void,
        addName: (name: string) => void
    }
) {
    // const emptyName = list.name.trim() === '';
    function formatCurrentList (list: CurrentPlaylistProps): SavedPlaylist {
        // if (!emptyName) {
            const id = crypto.randomUUID();
            return {
                id: id,
                name: list.name,
                songsIds: list.songsIds
            }
        // }
    }
    const listIsEmpty = list.songsIds.length === 0;
    
    let mainTable: ReactNode;
    if(listIsEmpty) {
        mainTable = <tr> 
                        <td id='list-is-empty-message' colSpan={2}>No songs added yet. Add one to save.</td> 
                    </tr>
    } else {
        mainTable = 
            list.songsIds.map(songId=> 
                <CurrentPlaylistItem 
                    key={songId} 
                    songId={songId} 
                    removeSong={removeSong}
                    library={lib}
            />)
    }

    return (
        <div className={Styles['table-container']}>
            <div className={Styles['table-header']}>
                <form className={Styles['table-title']}
                        onSubmit={(e) => e.preventDefault()} 
                        >
                    <input 
                            aria-label='Playlist name'
                            value={list.name}
                            type="text"
                            placeholder='My playlist'
                            onChange={(e) => addName(e.target.value)}
                            />
                    <button aria-label='Edit playlist title'>
                        <img src="images/pen-to-square-regular.svg" alt="" />
                    </button>
                </form>
                <CtaButton className={Styles['save-playlist-btn']} 
                            disabled={listIsEmpty}
                            aria-describedby={listIsEmpty ? 'list-is-empty-message' : undefined}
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