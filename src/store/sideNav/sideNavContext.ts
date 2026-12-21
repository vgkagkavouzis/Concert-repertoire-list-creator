import { createContext } from "react";
import { useContext } from "react";
import type { SidenavContextValue } from "../../types/types";

export const SideNavContext = createContext<SidenavContextValue | null>(null);

export function useSideNav() {
    const sideNavValue = useContext(SideNavContext);
    if (sideNavValue === null) {
        throw new Error('useSideNav has to be inside the provider')
    }
    return sideNavValue;
}

