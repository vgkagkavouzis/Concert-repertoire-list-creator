import { type SideNavOptions } from "./types"
import { InputLibraryDisplay } from "../components/layout/sideNav/sidenav components/input-library-display/InputLibraryDisplay"

export const underConstruction = <div>'Under construction'</div>
export const sideNavOptions: SideNavOptions = [
    {Library: underConstruction}, 
    {Playlists: <InputLibraryDisplay/>}, 
    {Calendar: underConstruction}, 
    {Notes: underConstruction}, 
    {Account: underConstruction}]
