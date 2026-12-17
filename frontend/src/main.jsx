import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { TanStackDevtools } from '@tanstack/react-devtools'
import './index.css'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'


import App from './App.jsx'


const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
  
    <App />
    
    </BrowserRouter>
    <TanStackDevtools initialIsOpen={false}/>
    </QueryClientProvider>
  </StrictMode>,
)
