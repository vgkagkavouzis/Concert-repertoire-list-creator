import Styles from './sideNav.module.css'
import Image from '/images/logo-03-bar-play.svg'

const listComponents: {title: string;}[] = [
    {title: 'Library'},
    {title: 'Playlists'}, 
    {title: 'Calendar'}, 
    {title: 'Notes'}, 
    {title: 'Account'}];

export function SideNav () {
    return(
        <nav>
            <div className={Styles.header}>
                <img src={Image}/>
                <h1>Band Manager</h1>    
            </div>
            <ul className={Styles['list-components']}>
                {listComponents.map(item => 
                    <li key={item.title}>
                        <button><span>{item.title}</span></button> 
                    </li>
                )}
            </ul>
        </nav>
    )
}