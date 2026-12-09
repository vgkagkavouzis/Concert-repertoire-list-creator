import { type SideNavOptions } from "./types"
import { InputLibraryDisplay } from "../components/layout/sideNav/sidenav components/input-library-display/InputLibraryDisplay"
import Styles from '../App.module.css'


export const underConstruction = <div className={Styles['under-construction']}>
                                   <p>Under construction!</p> 
                                   <span>This section isn't ready yet..</span> 
                                </div>
                                
export const sideNavOptions: SideNavOptions = [
    {Library: <InputLibraryDisplay/>}, 
    {Playlists: underConstruction}, 
    {Concerts: underConstruction},
    {Calendar: underConstruction}, 
    {Notes: underConstruction}, 
    {Account: underConstruction}]
