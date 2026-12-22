import { useSongs } from "../../../../../../store/songs/songsContext";
import type { SavedPlaylist } from "../../../../../../types/types";
import { useSideNav } from "../../../../../../store/sideNav/sideNavContext";
import { Table } from "../../../../../UI/table/Table";
import { TableContainer } from "../../../../../UI/table/TableContainer";



function SavedPlaylistsRowComponent ({playlist}: 
    {playlist: SavedPlaylist}) {
    const {dispatch} = useSongs()
    const {sideNavCurrentDisplay} = useSideNav();

    function handleClickEdit () {
        sideNavCurrentDisplay('Library');
        dispatch({type: 'editPlaylist', 
                  payload: {editingId: playlist.id,
                            name: playlist.name,
                            songsIds: playlist.songsIds
                  }})
    }

    function handleClickDelete() {
        dispatch({type: 'deletePlaylist', payload: {editingId: playlist.id,
                                                    name: playlist.name,
                                                    songsIds: playlist.songsIds
        }})
    }

    return (
        <tr>
            <td>{playlist.name}</td>
            <td>{playlist.songsIds.length}</td>
            <td>
                <div>
                    <button disabled>Add to Concert</button>
                    <button onClick={handleClickEdit}>Edit</button>
                    <button onClick={handleClickDelete}>Delete</button>
                </div>
            </td>
        </tr>
    )
}

export function PlaylistsDisplayArea () {
    const {state} = useSongs();
    const lists = state.savedPlaylists;

    let mainTable;
    if (lists.length === 0) {
        mainTable = <tr>
                        <td colSpan={3}>No playlists added yet</td>
                    </tr>
    } else {
        mainTable = 
            lists.map(list => 
                    <SavedPlaylistsRowComponent 
                        key={list.id}
                        playlist={list}                
                    />
                )
    }

    const header = <h3>Saved Playlists</h3>

    const content = 
            <Table headings={["Name", "Songs", "Actions"]}>
                {mainTable}
            </Table>

    return (
        <TableContainer header={header}
                        content={content}>
        </TableContainer>
    )
}