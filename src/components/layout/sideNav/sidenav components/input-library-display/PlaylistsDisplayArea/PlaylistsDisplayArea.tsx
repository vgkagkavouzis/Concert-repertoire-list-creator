import { useSongs } from "../../../../../../store/songs/songsContext";
import type { SavedPlaylist } from "../../../../../../types/types";
import { useSideNav } from "../../../../../../store/sideNav/sideNavContext";
import { Table } from "../../../../../UI/table/Table";
import { TableContainer } from "../../../../../UI/table/TableContainer";
import Styles from './PlaylistsDisplayArea.module.css'
import { CtaButton } from "../../../../../UI/buttons/CtaButton";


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
                <div className={Styles['buttons-container']}>
                    <div>
                        <CtaButton disabled className={Styles['add-btn']}>Add to 
                            <img src="/images/chevron-down-solid-white.svg" alt="open concert button" />
                        </CtaButton>
                        <ul></ul>
                    </div>
                    <button  id={Styles['edit-btn']} onClick={handleClickEdit}>
                        <img src="/images/pen-to-square-regular.svg" alt="edit playlist button" />
                    </button>
                    <button id={Styles['delete-btn']} onClick={handleClickDelete}>
                        <img src="/images/delete.svg" alt="delete playlist button" />
                    </button>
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

    const header = <h3 className={Styles['header']}>Saved Playlists</h3>

    const content = 
            <Table columns={[{name: "Name"}, {name: "Songs"}, {name: "Actions", width: '10rem'}]}>
                {mainTable}
            </Table>

    return (
        <TableContainer header={header}
                        content={content}
                        className={Styles['table-container-new-class']}>
        </TableContainer>
    )
}