import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { SideNavProvider } from './store/sideNav/sideNavProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SideNavProvider>
      <App /> 
    </SideNavProvider>
  </StrictMode>,
)
