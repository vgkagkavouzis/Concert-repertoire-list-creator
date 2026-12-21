import { useSongs } from "../../../../../../store/songs/songsContext";
import type { SavedPlaylist } from "../../../../../../types/types";

function SavedPlaylistsRowComponent ({playlist}: 
    {playlist: SavedPlaylist}) {
    return (
        <tr>
            <td>{playlist.name}</td>
            <td>{playlist.songsIds.length}</td>
            <td>
                <div>
                    <button disabled>Add to Concert</button>
                    <button disabled>Edit</button>
                    <button disabled>Delete</button>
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

    return (
        <section>
            <h3>Saved Playlists</h3>
            <table>
                <thead>
                    <tr>
                        <th scope='col'>Name</th>         
                        <th scope='col'>Songs</th>
                        <th scope='col'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {mainTable} 
                </tbody>
            </table>
        </section>
    )
}