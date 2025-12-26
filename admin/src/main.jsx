import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import AdminsContextProvider from './context/AdminsContext.jsx'
import DocContextProvider from './context/DocContext.jsx'
import AppContextProvider from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <AdminsContextProvider>
    <DocContextProvider>
      <AppContextProvider>
        <App />
      </AppContextProvider>
    </DocContextProvider>
  </AdminsContextProvider>
    
  </BrowserRouter>,
)
