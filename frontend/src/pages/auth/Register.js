import React, { useState } from "react";
import { toast } from "react-toastify";

const Register = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [contact, setContact] = useState('')
    const [password, setPassword] = useState('')
    const [confirm_password, setConfirm] = useState('')

    const postData = async (e) => {
        e.preventDefault()

        if (!name || !email || !contact || !password || !confirm_password) {
            toast.error('All fields are required')
            return

        }

        try {
            const data = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                body: JSON.stringify({
                    name: name,
                    email: email,
                    contact: contact,
                    password: password,
                    confirm_password: confirm_password
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const res = await data.json()
            console.log(res)
            if (!data.ok) {
                toast.error(res.msg)
                return
            }
            toast.success(res.msg)

            setName('')
            setEmail('')
            setContact('')
            setPassword('')
            setConfirm('')
        }
        catch (error) {
            console.log(error)
        }
    }

    return <>
        <div className="container text-center mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1">
                    <h3 className="text-light">Register</h3>
                    <form onSubmit={postData}>
                        <input className="form-control mt-4 reg2" type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)}></input><br />
                        <input className="form-control reg2" placeholder="Enter Your Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}></input><br />
                        <input className="form-control reg2" placeholder="Enter Contact" type="text" value={contact} onChange={(e) => setContact(e.target.value)}></input><br />
                        <input className="form-control reg2" placeholder="Enter Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}></input><br />
                        <input className="form-control reg2" placeholder="Enter Confirm Password" type="password" value={confirm_password} onChange={(e) => setConfirm(e.target.value)}></input><br />
                        <button className="btn reg3">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    </>
}

export default Register


{/* <form onSubmit={postData}>
            Name: <input type="text" value={name} onChange={(e) => setName(e.target.value)}></input><br /><br />
            Email: <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}></input><br /><br />
            Contact: <input type="text" value={contact} onChange={(e) => setContact(e.target.value)}></input><br /><br />
            Password: <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}></input><br /><br />
            Confirm Password: <input type="password" value={confirm_password} onChange={(e) => setConfirm(e.target.value)}></input><br /><br />
            <input type="submit"></input>
        </form> */}