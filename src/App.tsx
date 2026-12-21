import { useState} from 'react'
import { SideNav } from './components/layout/sideNav/sideNav'
import { sideNavOptions } from './types/const variables'
import Styles from './App.module.css'
import { SongsProvider } from './store/songs/songsProvider'

function App() {

  const [sideNavCurrentChoice, setSideNavCurrentChoice] = useState('Playlists');

  function sideNavCurrentDisplay (choice: string): void {
    setSideNavCurrentChoice(choice);
  }
  const currentChoice =  sideNavOptions.find(item => Object.keys(item)[0] === sideNavCurrentChoice);
  const currentChoiceFail: string = "This page isn't available. Pick another section from the menu."


  return (
    <SongsProvider>
      <div className={Styles['container']}>
        <SideNav clickFunction={sideNavCurrentDisplay}/>
        <main>
          {currentChoice ? Object.values(currentChoice)[0] : currentChoiceFail}
        </main>
      </div>
    </SongsProvider>
  )
}

export default App
