import { SideNav } from './components/layout/sideNav/sideNav'
import { InputLibraryDisplay } from './components/layout/main/input-library-display/InputLibraryDisplay'
import Styles from './App.module.css'

function App() {

  return (
    <div className={Styles['container']}>
      <SideNav/>
      <div>
        <InputLibraryDisplay/>
      </div>
    </div>
  )
}

export default App
