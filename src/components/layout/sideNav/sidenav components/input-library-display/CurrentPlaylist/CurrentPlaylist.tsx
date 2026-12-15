import {type Song } from '../../../../../../types/types';
import Styles from './CurrentPlaylist.module.css';
import { type ReactNode, type SubmitEvent} from "react";
import { CtaButton } from '../../../../../UI/CtaButton';
import { type SavedPlaylist } from '../../../../../../types/types';


function CurrentPlaylistItem ({songId, removeSong, library}: {songId: string, removeSong: (song: string) => void, library: Song[]}){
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
        // const [name, setName] = useState('')
        // const nameInput = useRef(null);


        function handleSubmit (e: SubmitEvent<HTMLFormElement>) {
            e.preventDefault();
            // const newValue = nameInput.current.value;
            // setName(newValue);
        }

        const startingName = 'My Playlist'

        function formatCurrentList (list: string[]): SavedPlaylist {
            const id = crypto.randomUUID();
            return {
                id: id,
                name: startingName,
                songsIds: [...list]
            }
        }
        const listIsEmpty = list.length === 0;
        
        let mainTable: ReactNode;
        if(listIsEmpty) {
            mainTable = <tr> 
                            <td id={'list-is-empty-message'} colSpan={2}>No songs added yet. Add one to save.</td> 
                        </tr>
        } else {
            mainTable = 
                list.map(songId=> 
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
                          onSubmit={handleSubmit} 
                          >
                        <input 
                        // ref={nameInput}
                               type="text"
                               placeholder='My playlist'/>
                        <button>
                            <img src="images/pen-to-square-regular.svg" alt="edit title button" />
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