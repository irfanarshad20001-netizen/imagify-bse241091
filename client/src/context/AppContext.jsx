/* eslint-disable react-refresh/only-export-components */
import axios from 'axios'
import { createContext, useEffect, useState } from 'react'

export const AppContext = createContext()

const AppContextProvider = (props) => {
    const [user, setUser] = useState(null)
    const [showLogin, setShowLogin] = useState(false)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [credit, setCredit] = useState(0)

    const backendUrl = import.meta.env.VITE_BACKEND_URL ||
        'https://imagify-bse241091.vercel.app'

    const logout = () => {
        localStorage.removeItem('token')
        setToken('')
        setUser(null)
        setCredit(0)
    }

    useEffect(() => {
        if (!token) {
            return
        }

        const loadUser = async () => {
            try {
                const { data } = await axios.get(
                    `${backendUrl}/api/user/credits`,
                    { headers: { token } }
                )

                if (data.success) {
                    setUser(data.user)
                    setCredit(data.user.creditBalance)
                }
            } catch (error) {
                console.error('Unable to load current user:', error)
                logout()
            }
        }

        loadUser()
    }, [backendUrl, token])

    const value = {
        user,
        setUser,
        showLogin,
        setShowLogin,
        token,
        setToken,
        credit,
        setCredit,
        backendUrl,
        logout,
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider