import type { Song } from "../../../../../../types/types";
import Styles from './songLibrary.module.css'

export type LibraryRowProps = {
    song: Song;
    addToCurrentPlaylist: (song: Song) => void;
    deleteFromLibrary: (song: Song) => void;
    isIncludedInPlaylist: boolean;
}
export function LibraryRow ({
        song, 
        addToCurrentPlaylist, 
        deleteFromLibrary, isIncludedInPlaylist}: LibraryRowProps) 
{
        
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
            <td>{song.keySignature}</td>
            <td>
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