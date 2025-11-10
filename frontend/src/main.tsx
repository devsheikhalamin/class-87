import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from './components/theme-provider.tsx'
import { RouterProvider } from "react-router/dom";
import router from './router/index.tsx';
import { Toaster } from 'sonner';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './redux/store.ts';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ReduxProvider store={store}>
        <RouterProvider router={router} />
        <Toaster />
      </ReduxProvider>
    </ThemeProvider>
  </StrictMode>,
)
