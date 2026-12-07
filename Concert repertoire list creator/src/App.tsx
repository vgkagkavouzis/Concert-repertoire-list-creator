import { useState, type ReactNode } from 'react'
import { SideNav } from './components/layout/sideNav/sideNav'
import { type SideNavOptions } from './types/types'
import { sideNavOptions } from './types/const variables'
import Styles from './App.module.css'

function App() {

  const [sideNavCurrentChoice, setSideNavCurrentChoice] = useState('Playlists');

  function sideNavCurrentDisplay (choice: string): void {
    setSideNavCurrentChoice(choice);
  }
  const currentChoice =  sideNavOptions.find(item => Object.keys(item)[0] === sideNavCurrentChoice);

  return (
    <div className={Styles['container']}>
      <SideNav clickFunction={sideNavCurrentDisplay}/>
      <main>
        {Object.values(currentChoice)[0]}
      </main>
    </div>
  )
}

export default App
