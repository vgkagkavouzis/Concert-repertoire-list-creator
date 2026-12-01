import { useState} from "react"
import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import { type FormValues, type ListFormat } from "../../../../../types/types"
import { Playlist } from "./Playlist/Playlist"
import { v4 as uuidv4 } from 'uuid';
import Styles from './InputLibraryDisplay.module.css'


export function InputLibraryDisplay () {
    const [library, setLibrary] = useState<ListFormat[]>([]);
    const libraryIsEmpty = library.length === 0 ? true : false;

    const [playlist, setPlaylist] = useState<ListFormat[]>([])
    const playlistIsEmpty = playlist.length === 0 ? true : false;

    function addToList ({list, song}: {list: ListFormat[],song: FormValues}) {
        const id = uuidv4()
        if (list === library) {
            setLibrary(prev => [...prev, {id: id, ...song}])
        } else if (list === playlist) {
            setPlaylist(prev => [...prev, {id: id, ...song}]);
        }
    }
    
    function deleteFromList ({list, song}: {list: ListFormat[], song: FormValues}) {
        const updatedList: ListFormat[] = list.filter(item => !(item.title===song.title && item.keySignature===song.keySignature));
        if(list === library) {
            setLibrary(updatedList);
        } else if (list === playlist) {
            setPlaylist(updatedList)
        }
    }
    

    return (
        <div className={Styles['container']}>
            <div>
                <InputArea onAddSong={(song) => addToList({list: library, song})}/>
                <SongLibrary 
                    library={library} 
                    libraryIsEmpty={libraryIsEmpty}
                    addToPlaylist={(song) => addToList({list: playlist, song})} 
                    deleteFromLibrary={(song) => deleteFromList({list: library, song})}/>
            </div>
            <Playlist 
                list={playlist} 
                playlistIsEmpty={playlistIsEmpty}
                deleteFromPlaylist={(song) => deleteFromList({list: playlist, song})}/>
        </div>
    )
}