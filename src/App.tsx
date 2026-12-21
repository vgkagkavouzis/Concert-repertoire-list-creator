import { SideNav } from './components/layout/sideNav/sideNav';
import Styles from './App.module.css';
import { SongsProvider } from './store/songs/songsProvider';
import { useSideNav } from './store/sideNav/sideNavContext';
import { sideNavOptions } from './types/const variables';

function App() {
  const {sideNavCurrentChoice} = useSideNav()

  const currentChoice =  sideNavOptions.find(item => Object.keys(item)[0] === sideNavCurrentChoice);
  const currentChoiceFail: string = "This page isn't available. Pick another section from the menu."

  return (
      <SongsProvider>
        <div className={Styles['container']}>
          <SideNav/>
          <main>
            {currentChoice ? Object.values(currentChoice)[0] : currentChoiceFail}
          </main>
        </div>
      </SongsProvider>
  )
}

export default App
