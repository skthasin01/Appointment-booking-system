import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'

import './index.css'
import router from './routes/Routes'

import { Toaster } from 'react-hot-toast'
import AuthProvider from './context/AuthProvider'
import ThemeProvider from './context/ThemeContext'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider>
            <AuthProvider>
                <RouterProvider router={router} />
                <Toaster
                    position='top-right'
                    toastOptions={{ className: 'font-mulish text-sm' }}
                />
            </AuthProvider>
        </ThemeProvider>
    </StrictMode>,
)
