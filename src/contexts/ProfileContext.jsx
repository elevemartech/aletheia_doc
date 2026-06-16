import { createContext, useContext, useState } from 'react'

const ProfileContext = createContext({ profile: 'all', setProfile: () => {} })

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState('all')
  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  return useContext(ProfileContext)
}
