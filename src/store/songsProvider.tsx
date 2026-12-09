import { useReducer, type ReactNode } from "react";
import { SongsContext } from "./songsContext";
import { songsReducer, songsInitialState } from "./songsReducer";


export function SongsProvider ({children}: {children: ReactNode}) {
    //useReducer TODO: When adding save to local storage, add three arguments, where the 3rd is a function that gets the initial state ONLY once in the beggining.
    const [state, dispatch] = useReducer(songsReducer, songsInitialState);
    
    return (
        <SongsContext value={{state, dispatch}}>
            {children}
        </SongsContext>
    )
}