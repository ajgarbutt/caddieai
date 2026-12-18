import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { authClient } from '../auth'
import { disableGuestMode, enableGuestMode, isGuestMode } from '../utils/localStorage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [status, setStatus] = useState('loading')
  const [user, setUser] = useState(null)
  const [notice, setNotice] = useState(null)
  const accountPrompt = useRef(false)

  const dismissNotice = useCallback(() => {
    setNotice(null)
  }, [])

  const refresh = useCallback(async () => {
    const result = await authClient.getSession()
    if (result?.data?.session && result.data.user) {
      disableGuestMode()
      accountPrompt.current = false
      setNotice(null)
      setUser(result.data.user)
      setStatus('authenticated')
      return result.data.user
    }
    setUser(null)
    setStatus(isGuestMode() && !accountPrompt.current ? 'guest' : 'anonymous')
    return null
  }, [])

  useEffect(() => {
    refresh().catch(() => {
      setUser(null)
      setStatus(isGuestMode() && !accountPrompt.current ? 'guest' : 'anonymous')
    })
  }, [refresh])

  const continueAsGuest = useCallback(() => {
    enableGuestMode()
    accountPrompt.current = false
    setNotice(null)
    setUser(null)
    setStatus('guest')
  }, [])

  const openAccount = useCallback(() => {
    disableGuestMode()
    accountPrompt.current = true
    setUser(null)
    setNotice('left-sample')
    setStatus('anonymous')
  }, [])

  const signOut = useCallback(async () => {
    const result = await authClient.signOut()
    if (result?.error) {
      throw new Error(result.error.message || 'Could not sign out.')
    }
    disableGuestMode()
    accountPrompt.current = false
    setUser(null)
    setNotice('signed-out')
    setStatus('anonymous')
  }, [])

  return (
    <AuthContext.Provider
      value={{ status, user, notice, dismissNotice, refresh, signOut, continueAsGuest, openAccount }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
