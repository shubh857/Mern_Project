import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ( {children} ) => {
    const {isAuth, loading} = useContext(AuthContext)
    
    if(loading){
        return <p>Loading...</p>
    }
    if(!isAuth) {
        return <Navigate to='/login' replace/>
    }
    return children

}

export default ProtectedRoute