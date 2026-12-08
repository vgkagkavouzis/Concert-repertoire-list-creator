import { useState} from "react"
import { InputArea } from "./input area/InputArea"
import { SongLibrary } from "./song library/SongLibrary"
import {type Song} from "../../../../../types/types"
import { Playlist } from "./Playlist/Playlist"
import Styles from './InputLibraryDisplay.module.css'


export function InputLibraryDisplay () {
    const [library, setLibrary] = useState<Song[]>([]);
    const libraryIsEmpty = library.length === 0 ? true : false;

    const [playlist, setPlaylist] = useState<string[]>([])
    const playlistIsEmpty = playlist.length === 0 ? true : false;

    function addToList ({list, song}: {list: Song[] | string[], song: Song}) {
        if (list === library) {
            const id = crypto.randomUUID();
            setLibrary(prev => [...prev, {...song, id: id}])
        } else if (song && list === playlist) {
            setPlaylist(prev => [...prev, song.id]);
        }
    }
    
    function deleteFromLibrary ({list, song}: {list: Song[], song: Song}) {
        //TODO: Make a warning: 'This song is already in a playlist, delete it anyway?'
        const updatedLibrary: Song[] = list.filter(item => item.id !== song.id)
        setLibrary(updatedLibrary);
        const updatedPlaylist = playlist.filter(songId => songId !== song.id)
        setPlaylist(updatedPlaylist);
    }

    function removeFromPlaylist({list, id}: {list: string[], id: string}) {
        const updatedList: string[] = list.filter(songId => songId !== id);
        setPlaylist(updatedList);
    }
    

    return (
        <div className={Styles['container']}>
            <div>
                <InputArea onAddSong={(song) => addToList({list: library, song: song})}/>
                <SongLibrary 
                    library={library} 
                    libraryIsEmpty={libraryIsEmpty}
                    addToPlaylist={(song) => addToList({list: playlist, song: song})} 
                    deleteFromLibrary={(song) => deleteFromLibrary({list: library, song})}/>
            </div>
            <Playlist 
                list={playlist} 
                playlistIsEmpty={playlistIsEmpty}
                removeSong={(id) => removeFromPlaylist({list: playlist, id})}
                lib={library}
                />
        </div>
    )
}