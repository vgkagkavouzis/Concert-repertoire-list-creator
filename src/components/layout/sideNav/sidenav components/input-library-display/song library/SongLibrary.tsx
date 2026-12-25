import type { Song, CurrentPlaylistProps } from "../../../../../../types/types";
import Styles from './songLibrary.module.css';
import type { ReactNode } from "react";
import { LibraryRow } from "./LibraryRow";
import { Table } from "../../../../../UI/table/Table";
import { TableContainer } from "../../../../../UI/table/TableContainer";


export type SongLibraryProps = {
    playlist: CurrentPlaylistProps;
    library: Song[];
    addToCurrentPlaylist: (song: Song) => void;
    deleteFromLibrary: (song: Song) => void;
}

export function SongLibrary ({
        playlist, 
        library, 
        addToCurrentPlaylist,
        deleteFromLibrary
    }: SongLibraryProps) 
{
    
    let mainTable: ReactNode;
    
    if(library.length === 0) {
        mainTable = <tr> 
                        <td colSpan={3}>No songs added yet</td> 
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

    const header = 
            <div className={Styles['table-title']}>
                <h3>Song Library</h3>
            </div>

    const content = 
            <div className={Styles['table-and-button-container']}>
                <Table columns={[{name: 'Song Name'}, {name: 'Key Signature'}, {name: 'Actions'}]}>
                    {mainTable}
                </Table>
            </div>

    return(

        <TableContainer header={header}
                        content={content}>
        </TableContainer>

    )
}