import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    
    const navigate = useNavigate()
    const {login} = useContext(AuthContext)

    const logData = async (e) => {
        e.preventDefault()
        try {
            const data = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
                
            })
            const res = await data.json()
            console.log(res)
            if (!data.ok) {
                toast.error(res.msg)
                return
            }
            login(res.token, res.role)
            toast.success(res.msg)
            setEmail('')
            setPassword('')
            if(res.role === 'admin') {
                navigate('/admin')
            } 
            else {
                navigate('/profile')
            }
        }
        catch (error) {
            // toast.error('Unable to login')
            console.log(error)
        }
    }

    return <>
        <div className="container text-center mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1">
                    <h3 className="text-light">Login</h3>
                    <form onSubmit = { logData }>
                        <input className="form-control login1 mt-5" type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}></input><br />
                        <input className="form-control login1" type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)}></input><br /><br />
                        <button className="btn login2 ps-4 pe-4">Login</button><br/><br/>
                        <span><Link to='/forgot-password' className="forget">Forget Password?</Link></span><br/>
                        {/* <span>Don't have an account? </span><a href="#" className="forget">Sign up</a> */}
                    </form>
                </div>
            </div>
        </div>
    </>
}

export default Login




