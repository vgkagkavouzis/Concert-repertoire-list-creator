import Styles from './sideNav.module.css'
import Image from '/images/logo-03-bar-play.svg'
import { type SideNavOptions } from '../../../types/types'
import { sideNavOptions, underConstruction } from '../../../types/const variables'
import { InputLibraryDisplay } from './sidenav components/input-library-display/InputLibraryDisplay'



export function SideNav ({clickFunction}: {clickFunction(choice: string): void}) {
    return(
        <nav>
            <div className={Styles.header}>
                <img src={Image}/>
                <h1>Band Manager</h1>    
            </div>
            <ul className={Styles['list-components']}>
                {sideNavOptions.map(item => {
                    // Get the string ex. 'Library'
                    const identifier = Object.keys(item)[0];

                    return (
                        <li key={identifier}>
                          <button onClick={() => clickFunction(identifier)}><span>{identifier}</span></button>
                        </li>
                    )
                })
                
                // sideNavOptions.map(item => {
                //     return {
                //         <li key={}>
                //             <button onClick={() => clickFunction(item)}><span>{item}</span></button> 
                //         </li>
                
                // )
            
            }
            </ul>
        </nav>
    )
}