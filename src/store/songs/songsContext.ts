import {createContext, useContext} from "react";
import type { SongContextValue } from "../../types/types";

export const SongsContext = createContext<SongContextValue | null>(null);

export function useSongs() {
    const contextValue = useContext(SongsContext);
    if (contextValue === null) {
        throw new Error("useSongs must be inside SongsProvider")
    }
    return contextValue;
}

