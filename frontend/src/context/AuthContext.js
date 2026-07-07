import { createContext, useEffect, useState } from "react";

const AuthContext = createContext()

const AuthProvider = ({children}) => {
    const [token, setToken] = useState(null)
    const [role, setRole] = useState(null)
    const [isAuth, setIsAuth] = useState(false)
    const [loading, setLoading] = useState(true)

    //load from localStorage on refresh
    useEffect(() => {
        const storedToken = localStorage.getItem('token')
        const storedRole = localStorage.getItem('role')

        if (storedToken) {
            setToken(storedToken)
            setRole(storedRole)
            setIsAuth(true)
        }
        setLoading(false)
    }, [])

    const login = (token, role) => {
        localStorage.setItem('token', token)
        localStorage.setItem('role', role)

        setToken(token)
        setRole(role)
        setIsAuth(true)
    }

    const logout = () => {
        localStorage.clear()
        setToken(null)
        setRole(null)
        setIsAuth(false)
    }
    return (
  
        <AuthContext.Provider value = {{ token, role, isAuth, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
export {AuthContext}