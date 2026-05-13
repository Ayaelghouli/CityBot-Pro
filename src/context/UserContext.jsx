import { createContext, useState } from 'react'

export const UserContext = createContext()

export function UserProvider({ children }) {
  const [name, setName] = useState('Citoyen')
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('fr')

  const toggleDarkMode = () => setDarkMode(!darkMode)
  const toggleLanguage = () => setLanguage(language === 'fr' ? 'en' : 'fr')

  return (
    <UserContext.Provider value={{
      name, setName,
      darkMode, toggleDarkMode,
      language, toggleLanguage
    }}>
      {children}
    </UserContext.Provider>
  )
}
