import { useState, type ReactNode } from "react";
import { SideNavContext } from "./sideNavContext";

export function SideNavProvider ({children}: {children: ReactNode}) {

    const [sideNavCurrentChoice, setSideNavCurrentChoice] = useState<string>("Library");

    function sideNavCurrentDisplay (choice: string): void {
    setSideNavCurrentChoice(choice);
    }

    return (
        <SideNavContext value={{sideNavCurrentChoice, sideNavCurrentDisplay}}>
            {children}
        </SideNavContext>
    )

}