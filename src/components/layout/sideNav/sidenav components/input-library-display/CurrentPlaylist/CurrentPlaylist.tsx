import type { Song, CurrentPlaylistProps } from '../../../../../../types/types';
import Styles from './CurrentPlaylist.module.css';
import { type ReactNode, useRef} from "react";
import { CtaButton } from '../../../../../UI/buttons/CtaButton';
import { type SavedPlaylist } from '../../../../../../types/types';
import { InputMessagesToUser } from '../../../../../UI/messages/messages';
import { Input } from '../../../../../UI/input/Input';
import { useSongs } from '../../../../../../store/songs/songsContext';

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
        addName, 
    }: {
        list: CurrentPlaylistProps, 
        removeSong: (song: string) => void,
        lib: Song[],
        addPlaylistToSavedPlaylists: (currentList: SavedPlaylist) => void,
        addName: (name: string) => void,
    }
) {
    const {state} = useSongs();
    const inputTitle = useRef<HTMLInputElement>(null);
    const listIsEmpty = list.songsIds.length === 0;
    const inputIsEmpty = list.name.trim() === '';
    

    function saveAPlaylist (list: CurrentPlaylistProps): SavedPlaylist {
        if (list.editingId !== null) {
            return {
                id: list.editingId,
                name: list.name,
                songsIds: list.songsIds
            }
        } else {
            const id = crypto.randomUUID();
            return {
                id: id,
                name: list.name,
                songsIds: list.songsIds
            }
        }
    }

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
                <div className={Styles['table-title']}>
                    <div className={Styles['table-title-input-penButton']}>
                        <Input  id='playlistName'  
                                ref={inputTitle}
                                aria-label='Playlist name'
                                aria-invalid={inputIsEmpty}
                                aria-describedby='playlist-name-error'
                                value={list.name}
                                type="text"
                                onChange={(e) => {
                                    addName(e.target.value);
                                }}
                                message={inputIsEmpty ? InputMessagesToUser?.playlistTitleIsEmpty : undefined}
                                messageProps={{id:'playlist-name-error', role: 'alert'}}
                                
                                />
                        <button id={Styles['edit-pen-btn']}
                                aria-label='Edit playlist title'
                                onClick={() => inputTitle.current?.focus()}>
                            <img src="images/pen-to-square-regular.svg" alt="" />
                        </button>
                    </div>

                </div>
                <CtaButton className={Styles['save-playlist-btn']} 
                            disabled={listIsEmpty || inputIsEmpty}
                            aria-describedby={listIsEmpty ? 'list-is-empty-message' : undefined}
                            onClick={() => addPlaylistToSavedPlaylists(saveAPlaylist(list))
                            }>Save
                </CtaButton>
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