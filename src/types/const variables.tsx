import type { SideNavOptions} from "./types"
import { InputLibraryDisplay } from "../components/layout/sideNav/sidenav components/input-library-display/InputLibraryDisplay"
import { PlaylistsDisplayArea } from "../components/layout/sideNav/sidenav components/input-library-display/PlaylistsDisplayArea/PlaylistsDisplayArea"
import Styles from '../App.module.css'



//Under Construction

export const underConstruction = <div className={Styles['under-construction']}>
                                   <p>Under construction!</p> 
                                   <span>This section isn't ready yet..</span> 
                                </div>
                                
//Side nav

export const sideNavOptions: SideNavOptions = [
    {Library: <InputLibraryDisplay/>}, 
    {Playlists: <PlaylistsDisplayArea/>}, 
    {Concerts: underConstruction},
    {Calendar: underConstruction}, 
    {Notes: underConstruction}, 
    {Account: underConstruction}]
