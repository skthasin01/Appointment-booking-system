import { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(
        () => localStorage.getItem('appoint_theme') || 'light',
    )

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('appoint_theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
    }
    return (
        <ThemeContext.Provider
            value={{ theme, isDark: theme === 'dark', toggleTheme }}
        >
            {children}
        </ThemeContext.Provider>
    )
}
