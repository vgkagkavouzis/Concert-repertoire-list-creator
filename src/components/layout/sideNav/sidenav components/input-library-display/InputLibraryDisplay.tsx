import { useState} from "react"
import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import {type Song} from "../../../../../types/types"
import { Playlist } from "./Playlist/Playlist"
import Styles from './InputLibraryDisplay.module.css'


export function InputLibraryDisplay () {
    const [library, setLibrary] = useState<Song[]>([]);
    const libraryIsEmpty = library.length === 0 ? true : false;

    const [playlist, setPlaylist] = useState<Song[]>([])
    const playlistIsEmpty = playlist.length === 0 ? true : false;

    function addToList ({list, song}: {list: Song[], song: Song}) {
        if (list === library) {
            const songId = crypto.randomUUID();
            setLibrary(prev => [...prev, {...song, songId: songId}])
        } else if (song && list === playlist) {
            const id = crypto.randomUUID();
            setPlaylist(prev => [...prev, {...song, id: id}]);
        }
    }
    
    function deleteFromList ({list, song}: {list: Song[], song: Song}) {
        const updatedList: Song[] = list.filter(item => item.id !== song.id)
        if(list === library) {
            setLibrary(updatedList);
        } else if (list === playlist) {
            setPlaylist(updatedList)
        }
    }
    

    return (
        <div className={Styles['container']}>
            <div>
                <InputArea onAddSong={(song) => addToList({list: library, song: song})}/>
                <SongLibrary 
                    library={library} 
                    libraryIsEmpty={libraryIsEmpty}
                    addToPlaylist={(song) => addToList({list: playlist, song: song})} 
                    deleteFromLibrary={(song) => deleteFromList({list: library, song})}/>
            </div>
            <Playlist 
                list={playlist} 
                playlistIsEmpty={playlistIsEmpty}
                deleteFromPlaylist={(song) => deleteFromList({list: playlist, song})}/>
        </div>
    )
}